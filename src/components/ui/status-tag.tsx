import { CredentialStatus } from '@useparagon/connect';
import { Tag } from '@zendeskgarden/react-tags';

type StatusTagProps = {
  status: CredentialStatus;
};

export const StatusTag = ({ status }: StatusTagProps) => {
  if (status === CredentialStatus.VALID) {
    return (
      <Tag hue="successHue" className="ml-1">
        <span>Connected</span>
      </Tag>
    );
  }
  return null;
};
