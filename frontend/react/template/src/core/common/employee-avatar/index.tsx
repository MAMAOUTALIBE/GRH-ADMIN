import React from "react";
import ImageWithBasePath from "../../imageWithBasePath";

type EmployeeAvatarProps = React.HTMLAttributes<HTMLDivElement> & {
    photoUrl?: string | null;
    height?: string | number;
    width?: string | number;
    name?: string; // Used for fallback initials
    badge?: React.ReactNode;
};

const generateFallbackColor = (name: string) => {
    const colors = [
        "var(--bs-primary)",
        "var(--bs-secondary)",
        "var(--bs-success)",
        "var(--bs-danger)",
        "var(--bs-warning)",
        "var(--bs-info)",
        "var(--bs-indigo)",
        "var(--bs-purple)",
        "var(--bs-pink)",
    ];
    let hash = 0;
    if (!name) return colors[0];
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
};

/**
 * Single Source of Truth for Employee Avatar
 * Handles remote URL, fallback initials, and standardized styling.
 */
const EmployeeAvatar = ({
    photoUrl,
    width = 40,
    height = 40,
    className = "",
    name = "Employee",
    badge,
    style,
    ...rest
}: EmployeeAvatarProps) => {
    const initials = name
        ? name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase()
        : "EM";

    const fallbackBg = generateFallbackColor(name);

    // If we have a photoUrl, try to display it using ImageWithBasePath for consistency
    if (photoUrl) {
        return (
            <div
                className={`position-relative d-inline-block ${className}`}
                style={{ width, height, ...style }}
                title={name}
                {...rest}
            >
                <ImageWithBasePath
                    src={photoUrl}
                    alt={name}
                    className="w-100 h-100 rounded-circle object-fit-cover border"
                    style={{
                        borderColor: "var(--bs-border-color)",
                    }}
                />
                {badge}
            </div>
        );
    }

    // Fallback to Initials
    return (
        <div
            className={`d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-bold ${className}`}
            style={{
                width,
                height,
                backgroundColor: fallbackBg,
                fontSize: typeof width === 'number' ? (width * 0.4) : "1rem",
                ...style
            }}
            title={name}
            {...rest}
        >
            {initials}
            {badge}
        </div>
    );
};

export default EmployeeAvatar;
