import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AGENTIC_ERP_CASE_STUDY } from '../data/agentic-erp-case-study';
import { PORTFOLIO_AI_CONTEXT } from '../data/portfolio-ai-context';

export type PortfolioIntent = {
  filter: WorkFilterKey;
  relatedProjectIds: string[];
  response: string;
  restricted: boolean;
  caseStudyFragment?: string;
  action?: {
    label: string;
    filter: WorkFilterKey;
    prompt: string;
  };
};

export type WorkFilterKey =
  | 'all'
  | 'design-systems'
  | 'healthcare-ux'
  | 'ai-workflows'
  | 'angular-front-end'
  | 'automotive-crm'
  | 'gov-healthcare'
  | 'fintech'
  | 'enterprise-platform';

export type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  caseStudyFragment?: string;
  action?: {
    label: string;
    filter: WorkFilterKey;
    prompt: string;
  };
};

@Injectable({ providedIn: 'root' })
export class AiChatService {
  readonly conversation: ChatMessage[] = [];

  private readonly guardrailReply = PORTFOLIO_AI_CONTEXT.guardrailReply;
  private readonly personalFactsReply = PORTFOLIO_AI_CONTEXT.personalFactsReply;

  getAiResponse(prompt: string): Observable<string> {
    const intent = this.analyzePrompt(prompt);
    return of(intent.response);
  }

  addMessage(message: ChatMessage): void {
    this.conversation.push(message);
  }

  clearConversation(): void {
    this.conversation.splice(0, this.conversation.length);
  }

  analyzePrompt(prompt: string): PortfolioIntent {
    const input = prompt.toLowerCase().trim();

    if (!input) {
      return {
        filter: 'all',
        relatedProjectIds: [],
        response: this.guardrailReply,
        restricted: true
      };
    }

    const faqMatch = PORTFOLIO_AI_CONTEXT.faqAnswers.find(item =>
      this.matchesAny(input, item.keywords) || ('matches' in item && item.matches(input))
    );
    if (faqMatch) {
      return {
        filter: faqMatch.filter,
        relatedProjectIds: [...faqMatch.relatedProjectIds],
        response: faqMatch.response,
        caseStudyFragment: 'caseStudyFragment' in faqMatch ? faqMatch.caseStudyFragment : undefined,
        restricted: false
      };
    }

    if (this.matchesAny(input, [...PORTFOLIO_AI_CONTEXT.personalKeywords])) {
      return {
        filter: 'all',
        relatedProjectIds: [],
        response: this.personalFactsReply,
        restricted: false,
        action: {
          label: 'See related work',
          filter: 'enterprise-platform',
          prompt: 'Show how Robert applies this mindset to cross-functional product delivery'
        }
      };
    }

    if (this.matchesAny(input, ['rimini', 'vistalumina', 'w-9', 'erp'])) {
      return {
        filter: 'ai-workflows',
        relatedProjectIds: ['rimini'],
        response:
          'At VistaLumina / RiminiStreet, I led product design and UX engineering for an AI-powered ERP in Angular 19+. I worked on conversational UX, ServiceNow and SAP workflows, AI onboarding, document processing for scanned and handwritten W-9s, and token-based design system foundations.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['teradata'])) {
      return {
        filter: 'design-systems',
        relatedProjectIds: ['teradata'],
        response:
          'At Teradata, I led multi-brand design system architecture across Figma and Angular. I used CSS variables to support brand switching, dark mode, and accessibility, and used Storybook and Napsack for handoff.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['bd', 'carefusion', 'care fusion'])) {
      return {
        filter: 'healthcare-ux',
        relatedProjectIds: ['bd'],
        response:
          'At BD/CareFusion, I led product design and front-end architecture for healthcare platforms. I developed multi-brand design systems and Angular component libraries, and standardized accessibility and theming for internal products in HIPAA-regulated settings.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['servicenow', 'service now'])) {
      return {
        filter: 'enterprise-platform',
        relatedProjectIds: ['servicenow'],
        response:
          'At ServiceNow, I designed and coded reusable style guides and SCSS components for workflow products, including Visual Task Boards.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['dealersocket', 'dealer socket'])) {
      return {
        filter: 'automotive-crm',
        relatedProjectIds: ['dealersocket'],
        response:
          'At DealerSocket, I led UX and front-end development on a CRM redesign for automotive sales teams. I modernized legacy flows with responsive Angular, SCSS, and Kendo/Telerik components.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['maintenance net', 'maintenancenet', 'cisco', 'serviceexchange', 'service exchange'])) {
      return {
        filter: 'enterprise-platform',
        relatedProjectIds: ['cisco'],
        response:
          'At MaintenanceNet/Cisco, I designed and built ServiceExchange interfaces for quoting and contract workflows. I prototyped across browsers and focused on performance for daily use.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['bisvine', 'emr', 'ehr'])) {
      return {
        filter: 'healthcare-ux',
        relatedProjectIds: ['bisvine'],
        response:
          'I worked on BisVine, an EMR/EHR for allied health practices such as acupuncture, chiropractic, and massage. I focused on accessible workflows and clear clinical information.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['myhealthevet', 'my health e vet', 'veteran'])) {
      return {
        filter: 'gov-healthcare',
        relatedProjectIds: ['myhealthevet'],
        response:
          'On MyHealtheVet, I worked on making public-sector healthcare information easier to find and use for veterans.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['trowe', 't rowe', 't. rowe', 't rowe price'])) {
      return {
        filter: 'fintech',
        relatedProjectIds: ['trowe'],
        response:
          'For T. Rowe Price, I designed investment planning concepts, using different investor personas to decide what data to show and when.',
        restricted: false
      };
    }

    if (
      this.matchesAny(input, ['design system', 'token', 'storybook', 'component library', 'component libraries']) ||
      /\breact(?:\.?js)?\b/.test(input)
    ) {
      return {
        filter: 'design-systems',
        relatedProjectIds: ['teradata', 'bd', 'rimini'],
        response:
          'I built design systems for Teradata, BD, and Rimini, and my component work spans Angular and React. Most recently I connected three product libraries through Figma MCP and Code Connect. I wrote guidelines so AI workers could use the right components and tokens for ERP demos.',
        restricted: false,
        caseStudyFragment: AGENTIC_ERP_CASE_STUDY.fragment,
        action: {
          label: 'See more design system projects',
          filter: 'design-systems',
          prompt
        }
      };
    }

    if (this.matchesAny(input, ['healthcare', 'clinical', 'ehr', 'patient', 'wcag', 'accessibility'])) {
      return {
        filter: 'healthcare-ux',
        relatedProjectIds: ['bd', 'bisvine', 'myhealthevet'],
        response:
          'My healthcare work includes BD, BisVine EHR, and MyHealtheVet. I designed workflows around what clinical teams, patients, and veterans need to find and do.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['ai', 'assistant', 'workflow automation', 'document intelligence', 'agent'])) {
      return {
        filter: 'ai-workflows',
        relatedProjectIds: ['rimini', 'teradata'],
        response:
          'My AI work includes conversational ERP workflows and document processing at Rimini. I also built a pipeline that connects three design systems to the agents building ERP demos.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['angular', 'front-end', 'frontend', 'typescript', 'implementation', 'figma to code'])) {
      return {
        filter: 'angular-front-end',
        relatedProjectIds: ['teradata', 'bd', 'servicenow', 'dealersocket', 'snh-ncc'],
        response:
          'See my front-end work at Teradata, BD, ServiceNow, DealerSocket, and SNH/NCC. These projects show how I take UX designs through to implementation.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['automotive', 'dealer', 'crm', 'sales workflow'])) {
      return {
        filter: 'automotive-crm',
        relatedProjectIds: ['snh-ncc', 'dealersocket'],
        response:
          'I designed automotive CRM workflows at SNH/NCC and DealerSocket for sales, finance, and operations teams.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['government', 'veteran', 'public sector', 'myhealthevet'])) {
      return {
        filter: 'gov-healthcare',
        relatedProjectIds: ['myhealthevet'],
        response:
          'MyHealtheVet is my public-sector healthcare example. I worked on accessible navigation and clearer information for veterans.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['finance', 'fintech', 'investment', 'portfolio planning', 'trowe'])) {
      return {
        filter: 'fintech',
        relatedProjectIds: ['trowe'],
        response:
          'My T. Rowe Price work shows how I designed financial planning interfaces for different investor personas.',
        restricted: false
      };
    }

    if (this.matchesAny(input, ['enterprise', 'platform', 'operations'])) {
      return {
        filter: 'enterprise-platform',
        relatedProjectIds: ['servicenow', 'cisco', 'rimini'],
        response:
          'See my work at ServiceNow, Cisco, and Rimini for operational workflows and reusable interaction patterns.',
        restricted: false
      };
    }

    if (
      this.matchesAny(input, [
        'ux',
        'ui',
        'career',
        'resume',
        'experience',
        'projects',
        'work',
        'persona',
        'research',
        'challenge',
        'case study'
      ])
    ) {
      return {
        filter: 'all',
        relatedProjectIds: ['rimini', 'trowe', 'teradata', 'bd', 'bisvine', 'myhealthevet', 'snh-ncc', 'servicenow', 'dealersocket', 'cisco'],
        response:
          'Here are a few of my projects. Ask me about design systems, healthcare UX, AI workflows, Angular, fintech, or automotive CRM to see examples in that area.',
        restricted: false
      };
    }

    return {
      filter: 'all',
      relatedProjectIds: [],
      response: this.guardrailReply,
      restricted: true
    };
  }

  private matchesAny(input: string, terms: readonly string[]): boolean {
    return terms.some(term => input.includes(term));
  }

}
