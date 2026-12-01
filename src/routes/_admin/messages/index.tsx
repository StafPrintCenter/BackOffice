import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageHeader } from "@/components/site";
import { ContactTable } from "@/components/pages/messages/home";
import { useAdminContactsList } from "@/stores/useContactsStore";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/messages/")({
  head: () => ({
    meta: [
      { title: `Messages | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminMessages,
});

function AdminMessages() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminContactsList({ perPage: 100 });

  return (
    <>
      <PageHeader title="Messages" description="Messages reçus depuis le formulaire de contact." />
      <ContactTable
        items={items}
        isLoading={isLoading}
        onView={(contact) => navigate({ to: "/messages/$id", params: { id: contact.id } })}
      />
    </>
  );
}
