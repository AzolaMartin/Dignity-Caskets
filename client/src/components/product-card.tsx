import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const price = parseFloat(product.price);
  const originalPrice = parseFloat(product.originalPrice);
  const savings = Math.round(((originalPrice - price) / originalPrice) * 100);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <img 
        src={product.imageUrl} 
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-6">
        <h4 className="text-xl font-semibold text-slate-800 mb-2">{product.name}</h4>
        <p className="text-slate-600 mb-4">{product.description}</p>
        
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-2xl font-bold text-green-600">${price.toLocaleString()}</span>
            <span className="text-slate-500 line-through ml-2">${originalPrice.toLocaleString()}</span>
          </div>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            {savings}% Off
          </Badge>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-slate-600 mb-1">Material: {product.material}</p>
          <p className="text-sm text-slate-600">Colors: {product.colors.join(", ")}</p>
        </div>
        
        <Button asChild className="w-full">
          <Link href={`/product/${product.id}`} onClick={() => window.scrollTo(0, 0)}>
            View Details
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
