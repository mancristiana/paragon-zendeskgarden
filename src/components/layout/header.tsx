import { LG, MD, Span } from '@zendeskgarden/react-typography';
import { PALETTE } from '@zendeskgarden/react-theming';

export const Header = () => (
  <header className="mb-2">
    <LG tag="h2">Available sources</LG>
    <MD tag="p">
      <Span hue={PALETTE.grey['600']}>
        Connect a source to start syncing content.
      </Span>
    </MD>
  </header>
);
