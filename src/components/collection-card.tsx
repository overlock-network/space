"use client"

interface CollectionCardProps {
  collection: {
    contract: string
    name: string
    symbol: string
    description: string
    image: string
    total_tokens?: number
    floor_price?: string
  }
}

export function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <div 
      className="bg-card border rounded-xl p-4 flex flex-col gap-3 hover:bg-accent/50 transition-colors cursor-pointer"
    >
      <div className="aspect-square bg-muted/50 rounded-lg overflow-hidden flex items-center justify-center">
        <img 
          src={collection.image} 
          alt={collection.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            const fallback = e.currentTarget.nextElementSibling as HTMLElement
            if (fallback) {
              fallback.classList.remove('hidden')
            }
          }}
        />
        <span className="text-muted-foreground text-sm hidden">
          {collection.symbol}
        </span>
      </div>
      <div className="space-y-1">
        <h3 className="font-semibold text-sm truncate">{collection.name}</h3>
        <p className="text-xs text-muted-foreground line-clamp-2">
          {collection.description}
        </p>
        {collection.total_tokens && (
          <p className="text-xs text-muted-foreground">
            {collection.total_tokens.toLocaleString()} items
          </p>
        )}
        {collection.floor_price && (
          <p className="text-xs font-medium">
            Floor: {collection.floor_price} STARS
          </p>
        )}
      </div>
    </div>
  )
}