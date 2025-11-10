import { CredentialStatus } from '@useparagon/connect';
import { Button } from '@zendeskgarden/react-buttons';

type ActionButtonProps = {
  status: CredentialStatus | undefined;
  isInstalling: boolean;
  onDisconnect: () => void;
  onConnect: () => void;
};

export function ActionButton({
  isInstalling,
  status,
  onDisconnect,
  onConnect,
}: ActionButtonProps) {
  return (
    <Button
      isPrimary
      isDanger={status === CredentialStatus.VALID}
      onClick={status === CredentialStatus.VALID ? onDisconnect : onConnect}
      disabled={isInstalling}
    >
      {isInstalling
        ? 'Installing...'
        : status === CredentialStatus.VALID
          ? 'Disconnect'
          : status === CredentialStatus.INVALID
            ? 'Reconnect'
            : 'Connect'}
    </Button>
  );
}
