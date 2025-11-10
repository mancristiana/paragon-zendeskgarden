import { ReactNode } from 'react';
import styled from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import { Well } from '@zendeskgarden/react-notifications';
import { SM } from '@zendeskgarden/react-typography';

// const Component = styled(Well)`
//   // max-width: 256px;
// `;

const Description = ({ children }: { children: ReactNode }) => (
  <Well.Paragraph>
    <SM tag="span">{children}</SM>
  </Well.Paragraph>
);

const Illustration = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: ${PALETTE.grey[100]};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-block-end: 12px;
`;

export const Card = Object.assign(Well, {
  Description,
  Illustration,
});
