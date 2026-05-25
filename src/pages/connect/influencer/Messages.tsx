import { PageHeader } from "@/components/connect/PageHeader";
import { EmptyState } from "@/components/connect/EmptyState";
import { MessageSquare } from "lucide-react";

// TODO(real-data): wire to a `messages` table with realtime when v2 ships.
const Messages = () => (
  <div>
    <PageHeader
      eyebrow="inbox"
      title="messages"
      description="Threaded conversations between you, the agency, and your matched brands."
    />
    <EmptyState
      icon={MessageSquare}
      title="messaging launches with v2"
      description="For now, agency messages arrive in your notifications. Direct brand chat is coming soon."
    />
  </div>
);

export default Messages;
