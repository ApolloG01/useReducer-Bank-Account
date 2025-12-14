import { useReducer } from "react";
import "./styles.css";

function reducer(state, action) {
  if (!state.isActive && action.type !== "openAccount") {
    return state;
  }
  switch (action.type) {
    case "openAccount":
      return {
        ...state,
        balance: 500,
        isActive: true,
      };
    case "deposit":
      return { ...state, balance: state.balance + action.payload };
    case "withdraw":
      return {
        ...state,
        balance: state.balance - action.payload,
      };
    case "requestLoan":
      if (state.loan > 0) return state;
      return {
        ...state,
        loan: action.payload,
        balance: state.balance + action.payload,
      };
    case "payLoan":
      if (state.loan === 0) return state;
      return {
        ...state,
        loan: 0,
        balance: state.balance - state.loan,
      };
    case "closeAccount":
      if (state.loan !== 0 || state.balance !== 0) return state;
      return initialState;
    default:
      return state;
  }
}

const initialState = {
  balance: 0,
  loan: 0,
  isActive: false,
};

export default function App() {
  const [{ balance, loan, isActive }, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div className="App">
      <div className="header">
        <h1>
          🏦 UseReducer
          <br /> Bank Account
        </h1>
      </div>

      <div className="status-section">
        <div className="status-row">
          <span className="status-label">Status:</span>
          <span className={`status-badge ${isActive ? "active" : "inactive"}`}>
            {isActive ? "Active" : "Inactive"}
          </span>
        </div>

        <div className="balance-row">
          <span className="balance-label">Balance:</span>
          <span className={`balance-value ${balance < 0 ? "negative" : ""}`}>
            €{balance.toLocaleString()}
          </span>
        </div>

        <div className="balance-row">
          <span className="balance-label">Loan:</span>
          <span className={`loan-value ${loan === 0 ? "zero" : ""}`}>
            €{loan.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="actions">
        <button
          onClick={() => dispatch({ type: "openAccount" })}
          disabled={isActive}
          className="btn-open"
        >
          Open Account
        </button>

        <button
          onClick={() => dispatch({ type: "deposit", payload: 150 })}
          disabled={!isActive}
          className="btn-deposit"
        >
          💰 Deposit $150
        </button>

        <button
          onClick={() => dispatch({ type: "withdraw", payload: 50 })}
          disabled={!isActive}
          className="btn-withdraw"
        >
          💸 Withdraw $50
        </button>

        <button
          onClick={() => dispatch({ type: "requestLoan", payload: 5000 })}
          disabled={!isActive}
          className="btn-loan"
        >
          📋 Request Loan ($5,000)
        </button>

        <button
          onClick={() => dispatch({ type: "payLoan", payload: 5000 })}
          disabled={!isActive}
          className="btn-pay"
        >
          ✅ Pay Loan
        </button>

        <button
          onClick={() => dispatch({ type: "closeAccount" })}
          disabled={!isActive}
          className="btn-close"
        >
          ❌ Close Account
        </button>
      </div>

      <div className="footer">
        <p>
          💡 You can close your account only when balance and loan are both $0
        </p>
      </div>
    </div>
  );
}
