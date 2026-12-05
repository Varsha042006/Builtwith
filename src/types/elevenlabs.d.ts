/// <reference types="react" />

// Type declaration for the ElevenLabs ConvAI web component
// https://elevenlabs.io/docs/conversational-ai/guides/conversational-ai-widget

declare namespace React {
  namespace JSX {
    interface IntrinsicElements {
      "elevenlabs-convai": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          "agent-id"?: string;
          variant?: "tiny" | "compact" | "full";
          placement?: "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right";
          "start-collapsed"?: "always" | "mobile" | "never";
          dismissible?: "true" | "false";
        },
        HTMLElement
      >;
    }
  }
}
