import { createContext, useContext, useReducer, type ReactNode } from "react";

interface FleetState {
  filterValue: string;
  selectedVehicleId: string | null;
}

type FleetAction =
  | { type: "SET_FILTER"; payload: string }
  | { type: "SELECT_VEHICLE"; payload: string }
  | { type: "CLEAR_SELECTED_VEHICLE" };

const initialState: FleetState = {
  filterValue: "all",
  selectedVehicleId: null,
};

function fleetReducer(state: FleetState, action: FleetAction): FleetState {
  switch (action.type) {
    case "SET_FILTER":
      return { ...state, filterValue: action.payload };
    case "SELECT_VEHICLE":
      return { ...state, selectedVehicleId: action.payload };
    case "CLEAR_SELECTED_VEHICLE":
      return { ...state, selectedVehicleId: null };
  }
}

interface FleetContextValue {
  filterValue: string;
  setFilter: (value: string) => void;
  selectedVehicleId: string | null;
  selectVehicle: (id: string) => void;
  clearSelectedVehicle: () => void;
}

const FleetContext = createContext<FleetContextValue | null>(null);

export function FleetProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(fleetReducer, initialState);

  return (
    <FleetContext.Provider
      value={{
        filterValue: state.filterValue,
        setFilter: (value) => dispatch({ type: "SET_FILTER", payload: value }),
        selectedVehicleId: state.selectedVehicleId,
        selectVehicle: (id) => dispatch({ type: "SELECT_VEHICLE", payload: id }),
        clearSelectedVehicle: () => dispatch({ type: "CLEAR_SELECTED_VEHICLE" }),
      }}
    >
      {children}
    </FleetContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFleet() {
  const ctx = useContext(FleetContext);
  if (!ctx) throw new Error("useFleet must be used within a FleetProvider");
  return ctx;
}
