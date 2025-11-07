import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const MenuTable = ({ menu }) => (
  <Card>
    <CardHeader>
      <CardTitle>Menu</CardTitle>
    </CardHeader>
    <CardContent>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b text-left">
            <th className="p-2">Category</th>
            <th className="p-2">Name</th>
            <th className="p-2">Price (£)</th>
          </tr>
        </thead>
        <tbody>
          {menu.map((item) => (
            <tr key={item.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
              <td className="p-2">{item.category}</td>
              <td className="p-2">{item.name}</td>
              <td className="p-2">£{item.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </CardContent>
  </Card>
);

export default MenuTable;
