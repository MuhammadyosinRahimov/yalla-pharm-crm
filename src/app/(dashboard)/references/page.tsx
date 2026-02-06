import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Package, Ruler, CreditCard, FileText, BookOpen } from "lucide-react";

const references = [
  {
    title: "Все справочники",
    description: "Управление всеми справочниками для шаблонов",
    href: "/references/all",
    icon: BookOpen,
    highlighted: true,
  },
  {
    title: "Типы упаковки",
    description: "Управление типами упаковки товаров",
    href: "/references/packaging-types",
    icon: Package,
  },
  {
    title: "Единицы упаковки",
    description: "Управление единицами измерения упаковки",
    href: "/references/packaging-units",
    icon: Ruler,
  },
  {
    title: "Способы оплаты",
    description: "Управление способами оплаты",
    href: "/references/payment-methods",
    icon: CreditCard,
  },
  {
    title: "Формы выпуска",
    description: "Управление формами выпуска препаратов",
    href: "/references/release-forms",
    icon: FileText,
  },
];

export default function ReferencesPage() {
  return (
    <PageContainer
      title="Справочники"
      description="Управление справочными данными"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {references.map((ref) => {
          const Icon = ref.icon;
          return (
            <Link key={ref.href} href={ref.href}>
              <Card className={`transition-colors hover:border-primary cursor-pointer h-full ${ref.highlighted ? "border-primary/50 bg-primary/5" : ""}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${ref.highlighted ? "bg-primary/20" : "bg-primary/10"}`}>
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{ref.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {ref.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </PageContainer>
  );
}
