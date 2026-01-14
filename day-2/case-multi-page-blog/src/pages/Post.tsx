import { Link, Outlet } from "react-router-dom";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const postData = [
  {
    id: 1,
    name: "Kopi Arabika Premium",
    price: 55000,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80",
    description: "Kopi arabika berkualitas tinggi dari pegunungan Indonesia.",
  },
  {
    id: 2,
    name: "Teh Hijau Organik",
    price: 30000,
    image:
      "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=400&q=80",
    description: "Teh hijau segar dan menyehatkan dari perkebunan lokal.",
  },
];

export default function Post() {
  return (
    <>
      <h1 className="text-center text-2xl font-bold mb-4">Post Page</h1>
      <div className="p-10 text-center">
        <Card>
          <CardHeader>
            {postData.map((detail) => (
              <CardHeader>
                <CardTitle key={detail.id}>{detail.name}</CardTitle>
                <CardDescription>{detail.description}</CardDescription>
                <Link
                  to={`/post/post-detail/${detail.id.toString()}`}
                  className="mb-10"
                >
                  Detail
                </Link>
              </CardHeader>
            ))}
          </CardHeader>
        </Card>
      </div>
      <Outlet />
    </>
  );
}
