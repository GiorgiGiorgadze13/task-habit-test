import type { Habit } from "../types";

interface HabitTrackerProps {
  habits: Habit[];
  onMarkDone: (id: string) => void;
}

function HabitTracker({
  habits,
  onMarkDone,
}: HabitTrackerProps) {
  return (
    <div>
      <h2>Habits</h2>

      {habits.length === 0 ? (
        <p>No habits found</p>
      ) : (
        habits.map((habit) => (
          <div key={habit.id}>

            <h3>
              {habit.title}
            </h3>

            <p>
              Streak: {habit.streak}
            </p>

            <p>
              Status:{" "}
              {habit.completedToday
                ? "Done Today ✅"
                : "Not completed"}
            </p>


            <button
              onClick={() => onMarkDone(habit.id)}
              disabled={habit.completedToday}
            >
              Mark Done Today
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default HabitTracker;