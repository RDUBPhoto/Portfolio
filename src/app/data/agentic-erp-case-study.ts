export const AGENTIC_ERP_CASE_STUDY = {
  fragment: 'design-proof',
  title: 'Design systems for AI workers',
  image: 'ui-examples/RiminiStreet-vistalumina/Dashboard_Desktop.webp',
  brief:
    'I architected the component libraries for three product design systems and built a shared pipeline for designers, developers, and architects. Our goal was 100 agentic ERP demos in three months.',
  metrics: [
    { value: 3, label: 'Product design systems' },
    { value: 100, label: 'ERP demos in scope' },
    { value: 3, label: 'Months to deliver' }
  ],
  steps: [
    {
      title: 'Architect the product libraries',
      tools: 'Figma / tokens / variables',
      description:
        'I organized the components, tokens, and Figma variables for three products. I defined which library each app should use and how it should inherit that product’s styles.'
    },
    {
      title: 'Map Figma components to code',
      tools: 'Code Connect',
      description:
        'I mapped design components and variants to their code implementations. Those mappings gave AI workers a reference for which components to import and how to use them.'
    },
    {
      title: 'Give AI workers context and rules',
      tools: 'Figma MCP / worker guidelines',
      description:
        'I used Figma MCP to bring layout, component, and variable context into the build workflow. I wrote guidelines so workers could choose the right product library, apply its tokens, and compose ERP screens from existing components.'
    },
    {
      title: 'Review component changes',
      tools: 'Storybook / Chromatic',
      description:
        'I set up Storybook so teams could review components and their states in isolation. I added Chromatic to catch unintended visual changes across the libraries as teams built demos.'
    }
  ],
  chatSummary:
    'I architected three product design systems. Figma MCP gave AI workers design context, Code Connect pointed them to existing code, and my guidelines told them which libraries and tokens to use. I set up Storybook and Chromatic for review. Our target was 100 agentic ERP demos in three months.'
} as const;
