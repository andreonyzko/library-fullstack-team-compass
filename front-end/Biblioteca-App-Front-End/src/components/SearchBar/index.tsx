import GeneralInput from "../GeneralInput";
import YellowSelection from "../YellowSelection";
import "./style.css";

interface SearchBarProps {
  searchValue: string;
  onSearchChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  filterValue: string;
  onFilterChange: (value: string) => void;
  filterOptions: { value: string; label: string }[];
  onSubmit: (e: React.FormEvent) => void;
  filterLabel?: string;
  placeholder?: string;
}

export default function SearchBar({
  searchValue,
  onSearchChange,
  filterValue,
  onFilterChange,
  filterOptions,
  onSubmit,
  filterLabel = "Filtrar por:",
  placeholder = "Buscar...",
}: SearchBarProps) {
  return (
    <>
      <form className="search-container" onSubmit={onSubmit}>
        <div className="search-input-wrapper">
          <GeneralInput
            value={searchValue}
            type="text"
            placeholder={placeholder}
            onChange={onSearchChange}
            isSearch
          />
        </div>
        <div className="filter-section">
          <a className="filter-label">{filterLabel}</a>
          <YellowSelection
            options={filterOptions}
            value={filterValue}
            onChange={onFilterChange}
          />
        </div>
      </form>
      <div className="searchbar-divider" />
    </>
  );
}
