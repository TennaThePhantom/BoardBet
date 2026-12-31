import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu as MenuIcon, Gamepad2, ChevronDown } from "lucide-react";
import { MENU_CONFIG } from "./navConfig";

/**
 * Sidebar — tablet & up (hidden on mobile, where BottomNav takes over).
 *
 * Controlled by App's single `sidebarOpen` state:
 *  - Laptop & up (>= 1024px): pushes content. Open = 260px, closed = 72px rail.
 *  - Tablet (768px – 1023px): the 72px rail stays in the flow, and
 *    opening it overlays the expanded 260px panel on top of the content with a
 *    dark backdrop, so the content never shifts or resizes.
 */
export default function SideBar({ open, isOverlay, onToggle, onClose }) {
	const isCollapsed = !open;
	const [expandedMenus, setExpandedMenus] = useState({});

	// Close accordion menus when sidebar collapses to prevent awkward layouts
	useEffect(() => {
		if (isCollapsed) {
			setExpandedMenus({});
		}
	}, [isCollapsed]);

	const toggleAccordion = (label) => {
		if (isCollapsed) {
			// If collapsed, clicking an accordion parent opens the sidebar first
			onToggle();
			setExpandedMenus({ [label]: true });
		} else {
			setExpandedMenus((prev) => ({
				...prev,
				[label]: !prev[label],
			}));
		}
	};

	// In overlay mode, navigating should dismiss the panel
	const handleNavigate = () => {
		if (isOverlay) onClose();
	};

	const NavItem = ({ item, isSubItem = false }) => {
		const Icon = item.icon;
		const hasSubItems = item.subItems && item.subItems.length > 0;
		const isExpanded = expandedMenus[item.label];

		// The inner content of the button/link
		const itemContent = (
			<div
				className={`flex items-center w-full ${isCollapsed ? "justify-center" : "justify-between"}`}
			>
				<div className={`flex items-center ${isCollapsed ? "gap-0" : "gap-3"}`}>
					<Icon
						size={isSubItem ? 16 : 20}
						className={`flex-shrink-0 transition-all duration-300 ${isSubItem ? "opacity-70" : "opacity-90"} ${isCollapsed && !isSubItem ? "mx-auto" : ""}`}
					/>
					<span
						className={`whitespace-nowrap transition-all duration-300 font-medium ${isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100 w-auto block"} ${isSubItem ? "text-sm opacity-70" : "text-base"}`}
					>
						{item.label}
					</span>
				</div>

				{/* Accordion Chevron */}
				{hasSubItems && !isCollapsed && (
					<ChevronDown
						size={16}
						className={`transition-transform duration-300 opacity-50 ${isExpanded ? "rotate-180" : ""}`}
					/>
				)}
			</div>
		);

		// If sidebar is collapsed, wrap in a DaisyUI tooltip
		const buttonClass = `btn btn-ghost w-full font-normal hover:bg-base-content/10 text-base-content/80 hover:text-base-content transition-all duration-200
      ${isCollapsed ? "px-0 h-12 w-12 rounded-xl mx-auto" : "px-3 h-11 justify-start rounded-lg"}
      ${isSubItem ? "min-h-0 h-10 mt-1 bg-base-300/50" : ""}`;

		const InteractiveElement = item.path ? (
			<NavLink
				to={item.path}
				onClick={handleNavigate}
				aria-label={isCollapsed ? item.label : undefined}
				className={({ isActive }) =>
					isActive ? `${buttonClass} bg-base-content/15 text-base-content` : buttonClass
				}
			>
				{itemContent}
			</NavLink>
		) : (
			<button
				type="button"
				onClick={() => (hasSubItems ? toggleAccordion(item.label) : null)}
				aria-label={isCollapsed ? item.label : undefined}
				aria-expanded={hasSubItems ? !!isExpanded : undefined}
				className={buttonClass}
			>
				{itemContent}
			</button>
		);

		return (
			<li className="mb-1 list-none w-full flex flex-col relative">
				{isCollapsed ? (
					<div
						className="tooltip tooltip-right z-50 flex justify-center w-full"
						data-tip={item.label}
					>
						{InteractiveElement}
					</div>
				) : (
					InteractiveElement
				)}

				{/* Sub-items (Accordion Content) */}
				{hasSubItems && (
					<div
						className={`grid transition-all duration-300 ease-in-out w-full ${isExpanded && !isCollapsed ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
					>
						<div className="overflow-hidden w-full pl-4 border-l-2 border-base-content/5 ml-4 mt-1">
							{item.subItems.map((subItem, idx) => (
								<NavItem key={idx} item={subItem} isSubItem={true} />
							))}
						</div>
					</div>
				)}
			</li>
		);
	};

	return (
		<>
			{/* Layout spacer: reserves space in the flex row. Always the 72px rail
			    width on tablet; on laptop & up it follows the sidebar width so the
			    content is pushed. */}
			<div
				aria-hidden="true"
				className={`hidden md:block shrink-0 w-[72px] lg:transition-[width] lg:duration-300 ${open ? "lg:w-[260px]" : ""}`}
			/>

			{/* Backdrop — tablet overlay mode only */}
			<div
				aria-hidden="true"
				onClick={onClose}
				className={`hidden md:block lg:hidden fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
			/>

			<aside
				id="app-sidebar"
				data-theme="dim"
				aria-label="Main navigation"
				className={`hidden md:flex fixed inset-y-0 left-0 z-50 bg-base-200 border-r border-base-content/5 flex-col h-dvh transition-all duration-300 ease-in-out font-sans text-base-content
        ${isCollapsed ? "w-[72px]" : "w-[260px] max-w-[85vw] shadow-2xl lg:shadow-none"}`}
			>
				{/* Header / Brand Area */}
				<div className="h-16 flex items-center px-4 border-b border-base-content/5 shrink-0">
					<button
						type="button"
						onClick={onToggle}
						aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
						aria-expanded={open}
						aria-controls="app-sidebar"
						className="btn btn-ghost btn-square w-10 h-10 min-h-0 text-base-content/70 hover:text-base-content hover:bg-base-content/10"
					>
						<MenuIcon size={20} />
					</button>

					<div
						className={`ml-3 font-bold text-lg tracking-wide flex items-center gap-2 transition-all duration-300 whitespace-nowrap overflow-hidden
          ${isCollapsed ? "opacity-0 w-0" : "opacity-100 w-auto"}`}
					>
						<Gamepad2 size={24} className="text-primary" />
						BoardBet
					</div>
				</div>

				{/* Scrollable Navigation */}
				<nav className="flex-1 overflow-y-auto overflow-x-hidden p-3 custom-scrollbar">
					{MENU_CONFIG.map((section, idx) => (
						<React.Fragment key={section.id}>
							{/* Section Divider (Skip for first item) */}
							{idx > 0 && (
								<div
									className={`h-[1px] bg-base-content/10 my-3 mx-auto transition-all duration-300 ${isCollapsed ? "w-8" : "w-full"}`}
								/>
							)}

							{/* Section Title */}
							{section.title && (
								<div
									className={`text-xs font-bold text-base-content/40 tracking-wider mb-2 transition-all duration-300 whitespace-nowrap
                ${isCollapsed ? "opacity-0 h-0 overflow-hidden m-0" : "opacity-100 px-3 mt-4"}`}
								>
									{section.title}
								</div>
							)}

							{/* Section Items */}
							<ul className="flex flex-col m-0 p-0 w-full items-center">
								{section.items.map((item, itemIdx) => (
									<NavItem key={itemIdx} item={item} />
								))}
							</ul>
						</React.Fragment>
					))}
					<div className="h-10 shrink-0" /> {/* Bottom padding */}
				</nav>
			</aside>
		</>
	);
}
