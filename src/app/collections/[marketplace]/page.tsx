import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { getCollectionsByMarketplace } from "@/actions/stargaze"
import { CollectionCard } from "@/components/collection-card"

export default async function CollectionsPage({
  params,
}: {
  params: Promise<{ marketplace: string }>
}) {
  const { marketplace } = await params;
  const collections = await getCollectionsByMarketplace(marketplace);
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="/">
                    Dashboard
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>{marketplace.charAt(0).toUpperCase() + marketplace.slice(1)}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                {marketplace.charAt(0).toUpperCase() + marketplace.slice(1)} Collections
              </h1>
              <p className="text-muted-foreground">
                Explore NFT collections on {marketplace.charAt(0).toUpperCase() + marketplace.slice(1)}
              </p>
            </div>
          </div>
          <div className="grid auto-rows-min gap-4 md:grid-cols-3 lg:grid-cols-4">
            {collections.map((collection) => (
              <CollectionCard key={collection.contract} collection={collection} />
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}