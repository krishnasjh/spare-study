import { Search as SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function SearchPage() {
    return (
        <div>
            <header className="sticky top-0 z-40 flex items-center justify-between p-4 bg-card border-b">
                <h1 className="text-xl font-bold futuristic-font">Search Users</h1>
            </header>
            <div className="p-4">
                <div className="relative">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search by name or username..." className="pl-10" />
                </div>
                 <div className="p-4 text-center text-muted-foreground mt-10">
                    <p className="text-lg">Search functionality coming soon.</p>
                </div>
            </div>
        </div>
    )
}
