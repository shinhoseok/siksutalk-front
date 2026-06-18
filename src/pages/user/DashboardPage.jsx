import { useMeal } from "../../features/meal/hooks";

export default function DashboardPage() {
  const { meal, setMeal, updateMeal } = useMeal();

  return (
    <div className="container">
      <div className="card">
        <h2>오늘 식수 체크</h2>

        <div className="row">
          <span>점심</span>
          <input
            type="checkbox"
            checked={meal.lunch}
            onChange={(e) =>
              setMeal({ ...meal, lunch: e.target.checked })
            }
          />
        </div>

        <div className="row">
          <span>저녁</span>
          <input
            type="checkbox"
            checked={meal.dinner}
            onChange={(e) =>
              setMeal({ ...meal, dinner: e.target.checked })
            }
          />
        </div>

        <button onClick={updateMeal}>저장</button>
      </div>
    </div>
  );
}