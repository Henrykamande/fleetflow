
import React from 'react';

const iconProps = {
  className: "w-6 h-6",
  strokeWidth: "1.5",
  stroke: "currentColor",
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;


export const DashboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4h6v8h-6z" /><path d="M4 16h6v4h-6z" /><path d="M14 12h6v8h-6z" /><path d="M14 4h6v4h-6z" /></svg>
);
export const VehicleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" /></svg>
);
export const TripIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 17l4 4l4 -4" /><path d="M7 21v-18" /><path d="M17 3l-4 4l-4 -4" /><path d="M17 3v18" /></svg>
);
export const ExpenseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 14.25c0 .414 .336 .75 .75 .75h4.5c.414 0 .75 -.336 .75 -.75v-8.5c0 -.414 -.336 -.75 -.75 -.75h-4.5c-.414 0 -.75 .336 -.75 .75v8.5z" /><path d="M9 9h6" /><path d="M12 6v12" /><path d="M4 12h16" /></svg>
);
export const ServiceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5" /></svg>
);
export const SubscriptionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /><path d="M12 21a9 9 0 1 0 0 -18a9 9 0 0 0 0 18z" /><path d="M12 15l3.4 5.89" /><path d="M12 3l3.4 5.89" /><path d="M12 3l-3.4 5.89" /><path d="M12 15l-3.4 5.89" /></svg>
);
export const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /><path d="M21 21v-2a4 4 0 0 0 -3 -3.85" /></svg>
);
export const LogoutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" /><path d="M9 12h12l-3 -3" /><path d="M18 15l3 -3" /></svg>
);
export const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6l16 0" /><path d="M4 12l16 0" /><path d="M4 18l16 0" /></svg>
);
export const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>
);
export const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" {...iconProps} className="w-5 h-5"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2z" /><path d="M8 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2z" /><path d="M12 10a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2z" /><path d="M12 12l0 10" /><path d="M12 12l6 3" /><path d="M12 12l-6 3" /><path d="M12 12l6 -3" /><path d="M12 12l-6 -3" /></svg>
);

export const getIcon = (name: string) => {
    switch (name) {
        case 'Dashboard': return <DashboardIcon />;
        case 'Vehicles': return <VehicleIcon />;
        case 'Trips': return <TripIcon />;
        case 'Expenses': return <ExpenseIcon />;
        case 'Services': return <ServiceIcon />;
        case 'Subscription': return <SubscriptionIcon />;
        case 'Users': return <UserIcon />;
        default: return null;
    }
}
