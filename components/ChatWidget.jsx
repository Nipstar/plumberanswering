import Script from 'next/script';
import { RETELL } from '../lib/site';

// Retell's website chat widget. The public key only works on the domains allowed for it in Retell.
export default function ChatWidget() {
  return (
    <Script
      id="retell-widget"
      src="https://dashboard.retellai.com/retell-widget-v2.js"
      strategy="lazyOnload"
      data-public-key={RETELL.publicKey}
      data-agent-id={RETELL.chatAgentId}
      data-title="Answering Service for Plumbers"
      data-fab-text="Ask me how it works"
      data-popup-message="Losing calls while you're on a job? Ask me anything, or I can book you a call with Andy."
      data-bot-name="Andy's assistant"
      data-show-ai-popup-time="8"
      data-logo-url="https://answeringserviceforplumbers.com/logo.png"
      data-theme-color="#0a2a5e"
      data-component-color="#d3281a"
    />
  );
}
