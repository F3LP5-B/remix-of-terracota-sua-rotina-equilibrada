import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/fale-conosco")({ beforeLoad: () => { throw redirect({ to: "/contato" }); } });
