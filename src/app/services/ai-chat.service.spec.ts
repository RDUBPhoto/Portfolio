import { TestBed } from '@angular/core/testing';

import { AiChatService } from './ai-chat.service';

describe('AiChatService', () => {
  let service: AiChatService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AiChatService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('links questions about AI and design systems to the featured case study', () => {
    for (const prompt of ['How did you use AI in your design systems?', 'How do your AI workers use MCP?']) {
      const intent = service.analyzePrompt(prompt);

      expect(intent.caseStudyFragment).toBe('design-proof');
      expect(intent.response).toContain('Figma MCP');
      expect(intent.response).toContain('Code Connect');
      expect(intent.response).toContain('100 agentic ERP demos in three months');
    }
  });

  it('offers the featured work and the design systems catalogue for general questions', () => {
    const intent = service.analyzePrompt('Show design systems work');

    expect(intent.filter).toBe('design-systems');
    expect(intent.caseStudyFragment).toBe('design-proof');
    expect(intent.action?.filter).toBe('design-systems');
    expect(intent.response).toContain('Angular and React');
    expect(intent.response).toContain('Figma MCP and Code Connect');
  });

  it('recognizes questions about React', () => {
    const intent = service.analyzePrompt('What have you built in React?');

    expect(intent.restricted).toBeFalse();
    expect(intent.filter).toBe('design-systems');
  });
});
