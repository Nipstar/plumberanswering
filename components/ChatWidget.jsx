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
      data-title="Questions? Ask here"
    />
  );
}
