import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { DataContext } from "../../context/context";
import { categories } from "../../lib/categories";
import { MenuSkeleton } from "./skeleton";

export function MenuSection() {
  const { menu } = useContext(DataContext);
  const navigate = useNavigate();

  if (!menu.startar) return <MenuSkeleton />;

  return (
    <section id="favourite-menu" className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-20 flex flex-col items-center gap-10">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center tracking-tight">
        Customer Favourites
      </h2>

      {/* Table Wrapper (scrollable on mobile) */}
      <div className="table-parent w-full overflow-x-auto rounded-xl shadow-sm border border-border/40">
        <Table className="min-w-[700px] text-sm sm:text-base">
          <TableHeader>
            <TableRow className="bg-muted/60">
              {categories.map((category) => (
                <TableHead
                  key={category.key}
                  className="text-center font-semibold text-foreground whitespace-nowrap px-3 sm:px-4 py-3"
                >
                  {category.title}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 6 }).map((_, i) => (
              <TableRow key={i} className="hover:bg-muted/20">
                {categories.map((category) => (
                  <TableCell
                    key={category.key}
                    className="px-3 sm:px-4 py-3 text-muted-foreground text-center whitespace-nowrap"
                  >
                    {menu[category.key]?.[i]?.name || ""}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Button
        onClick={() => navigate("/menu")}
        size="lg"
        className="px-8 py-6 text-base sm:text-lg rounded-2xl shadow-md hover:shadow-xl transition-all"
      >
        View Full Menu & Order
      </Button>
    </section>
  );
}
