import { Link } from "react-router-dom";

type BreadcrumbItem = {
  label: string;
  to?: string; // If present, renders as a link; else, as active/current
  iconClass?: string; // Optional icon class for icons
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export const Breadcrumb = ({ items }: BreadcrumbProps) => (
  <nav aria-label="breadcrumb">
    <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
      {items.map((item, idx) => (
        <li
          key={idx}
          className={`breadcrumb-item d-flex align-items-center${!item.to ? " active" : ""}`}
          aria-current={!item.to ? "page" : undefined}
        >
          {item.to ? (
            <Link to={item.to}>
              {item.iconClass && <i className={`${item.iconClass} me-1`} />}
              {item.label}
            </Link>
          ) : (
            <>
              {item.iconClass && <i className={`${item.iconClass} me-1`} />}
              {item.label}
            </>
          )}
        </li>
      ))}
    </ol>
  </nav>
);