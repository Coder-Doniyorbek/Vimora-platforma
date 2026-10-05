import { redirect } from "next/navigation";

export default async function CheckoutPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  // Redirect to order form with template pre-selected
  redirect(`/order?template=${slug}`);
}