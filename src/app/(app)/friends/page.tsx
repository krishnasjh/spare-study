import { Button } from "@/components/ui/button";

export default function FriendsPage() {
    return (
        <div>
            <header className="sticky top-0 z-40 flex items-center justify-between p-4 bg-card border-b">
                <h1 className="text-xl font-bold futuristic-font">Friends & Support</h1>
            </header>
            <div className="p-4 flex gap-4 justify-center">
                <Button>View Requests</Button>
                <Button>Contact Support</Button>
            </div>
            <div className="p-4 text-center text-muted-foreground mt-10">
                <p className="text-lg">Friends list and groups are coming soon.</p>
            </div>
        </div>
    )
}
