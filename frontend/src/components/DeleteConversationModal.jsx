import ConfirmDeleteModal from './ConfirmDeleteModal';

const DeleteConversationModal = ({
  conversation,
  isDeleting = false,
  error = '',
  onCancel,
  onConfirm,
}) => {
  return (
    <ConfirmDeleteModal
      isOpen={Boolean(conversation)}
      title="Delete conversation"
      subtitle="This action cannot be undone."
      itemName={conversation?.title || 'Untitled Conversation'}
      description="This will remove the conversation from your sidebar history. Your generated images will remain preserved."
      isDeleting={isDeleting}
      error={error}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  );
};

export default DeleteConversationModal;
