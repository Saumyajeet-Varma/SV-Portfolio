import SidebarItem from "./SidebarItem"
import { Briefcase, Code, FileText, Home, Layers, Mail, Menu, Settings, Trophy, User, X } from "lucide-react";

const menu = [
    { icon: <Home size={18} />, label: "Hero", to: "/" },
    { icon: <User size={18} />, label: "About", to: "/about" },
    { icon: <Code size={18} />, label: "Skills", to: "/skills" },
    { icon: <Briefcase size={18} />, label: "Projects", to: "/projects" },
    { icon: <Layers size={18} />, label: "Experience", to: "/experience" },
    { icon: <Trophy size={18} />, label: "Achievements", to: "/achievements" },
    { icon: <FileText size={18} />, label: "Resume", to: "/resume" },
    { icon: <Mail size={18} />, label: "Contact", to: "/contact" },
    { icon: <Settings size={18} />, label: "Settings", to: "/settings" },
];

const Sidebar = ({ open, setOpen }) => {

    return (
        <aside className={`${open ? "w-64" : "w-20"} h-screen fixed left-0 top-0 z-40 transition-all duration-300 backdrop-blur-xl bg-white/30 dark:bg-white/5 border-r border-white/20 p-4 flex flex-col justify-between`}>
            <div>
                <div className="flex items-center justify-between mb-8 ml-3">
                    {open && (
                        <h1 className="text-xl font-semibold text-black dark:text-white">
                            Sections
                        </h1>
                    )}

                    <button
                        onClick={() => setOpen(!open)}
                        className="text-black dark:text-white"
                        style={{ cursor: "pointer" }}
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="space-y-2">
                    {menu.map((item) => (
                        <SidebarItem
                            key={item.to}
                            icon={item.icon}
                            label={item.label}
                            to={item.to}
                            open={open}
                        />
                    ))}
                </nav>
            </div>
        </aside>
    );
}

export default Sidebar