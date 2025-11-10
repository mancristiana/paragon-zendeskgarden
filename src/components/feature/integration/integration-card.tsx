import { useState } from 'react';
import { CredentialStatus } from '@useparagon/connect';

import { Button } from '@zendeskgarden/react-buttons';
import { Card } from '@/components/ui/card';
import { IntegrationModal } from './integration-modal/integration-modal';
import { StatusTag } from '@/components/ui/status-tag';

type Props = {
  integration: string;
  name: string;
  icon: string;
  status: CredentialStatus | undefined;
};

export function IntegrationCard(props: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Card>
      <Card.Illustration>
        <img src={props.icon} width={20} />
      </Card.Illustration>
      <Card.Title>
        {props.name} {props.status && <StatusTag status={props.status} />}
      </Card.Title>
      <Card.Paragraph>Sync content from {props.name}.</Card.Paragraph>
      <div className="flex gap-2 items-center">
        <Button isLink onClick={() => setIsModalOpen(true)}>
          {props.status ? 'Manage' : 'Start'}
        </Button>
      </div>
      {isModalOpen && (
        <IntegrationModal
          onClose={() => setIsModalOpen(false)}
          integration={props.integration}
          name={props.name}
          icon={props.icon}
          status={props.status}
        />
      )}
    </Card>
  );
}

IntegrationCard.Skeleton = Skeleton;

function Skeleton() {
  return (
    <Card className="animate-pulse">
      <Card.Title>
        <div className="flex gap-2 items-center justify-between">
          <div className="flex gap-2 items-center">
            <div className="w-[30px] h-[30px] bg-border rounded-full"></div>
            <div className="w-20 h-4 bg-border rounded"></div>
          </div>
        </div>
      </Card.Title>
    </Card>
  );
}
