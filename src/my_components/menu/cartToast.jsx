import { toast } from "sonner"
import { Button } from "@/components/ui/button"


export function SonnerDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("Event has been created", {
          description: "Sunday, December 03, 2023 at 9:00 AM",
          action: {
            label: "Undo",
            onClick: () => console.log("Undo"),
          },
        })
      }
    >
      Show Toast
    </Button>
  )
}

const cssStyle = `
  .scrollbar {
  scrollbar-width: thin;       /* Firefox */
  scrollbar-color: #3b82f6 #e5e7eb; /* thumb track */
}
`

function CodeSample(){
  return <div class="relative overflow-x-auto scrollbar">
  <div class="absolute top-0 left-0 h-full w-4 bg-gradient-to-r from-gray-200 to-transparent pointer-events-none"></div>
  <div class="flex space-x-4">
    {/* <!-- category items --> */}
  </div>
</div>
return <div class="overflow-x-auto scrollbar scrollbar-thumb-blue-500 scrollbar-track-gray-200">
  <div class="flex space-x-4">
    <div class="px-4 py-2 bg-gray-100 rounded">Category 1</div>
    <div class="px-4 py-2 bg-gray-100 rounded">Category 2</div>
    <div class="px-4 py-2 bg-gray-100 rounded">Category 3</div>
    <!-- more categories -->
  </div>
</div>
}