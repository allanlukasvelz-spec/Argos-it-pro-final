import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { defaultLocale, getSelectableLocale, localeStorageKey } from "@/i18n/config";
import { translate } from "@/i18n/dictionaries";
import ServiceDetailView from "@/components/pages/ServiceDetailView";
import { getServiceBySlug, serviceDefinitions, type ServiceSlug } from "@/lib/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return serviceDefinitions.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Servicio no encontrado | ARGOS-IT"
    };
  }

  const cookieStore = await cookies();
  const locale = getSelectableLocale(cookieStore.get(localeStorageKey)?.value) ?? defaultLocale;
  const base = `services.${service.slug}`;

  return {
    title: `${translate(locale, `${base}.title`, service.slug)} | ARGOS-IT`,
    description: translate(locale, `${base}.description`, ""),
    alternates: { canonical: `/servicios/${service.slug}` }
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return <ServiceDetailView slug={service.slug as ServiceSlug} />;
}
