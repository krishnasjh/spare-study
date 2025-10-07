'use client';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ChevronRight, LogOut, Moon, Settings, Sun } from "lucide-react";
import { useTheme } from "@/context/theme-provider";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";

const SettingsListItem = ({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) => (
    <div 
        className="flex items-center justify-between p-3 rounded-lg cursor-pointer hover:bg-muted"
        onClick={onClick}
    >
        <div className="flex items-center gap-3">
            {children}
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </div>
);

export function SettingsSheet() {
    const { theme, setTheme } = useTheme();
    const router = useRouter();
    const { user } = useAuth();

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    }

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/login');
    }

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle className="futuristic-font">Settings</SheetTitle>
                </SheetHeader>
                <div className="py-4 space-y-2">
                    <SettingsListItem onClick={toggleTheme}>
                        {theme === 'light' ? <Sun className="h-5 w-5 text-muted-foreground" /> : <Moon className="h-5 w-5 text-muted-foreground" />}
                        <span>Toggle Night Mode</span>
                    </SettingsListItem>
                    {/* More items can be added here */}
                </div>
                 <div className="absolute bottom-4 left-4 right-4">
                    <Button variant="destructive" className="w-full" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
