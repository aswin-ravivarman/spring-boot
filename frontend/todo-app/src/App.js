import React, { useEffect, useState } from "react";
import yearPlanAPI from "./apiService";
import TabButtons from "./components/TabButtons";
import AddItemForm from "./components/AddItemForm";
import ItemList from "./components/ItemList";
import ErrorMessage from "./components/ErrorMessage";
import LoadingSpinner from "./components/LoadingSpinner";
import "./App.css";

function App() {
  const [plan, setPlan] = useState({
    id: null,
    goals: [],
    pending: [],
    achievements: []
  });
  const [activeTab, setActiveTab] = useState("goals");
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Load plan on component mount
  useEffect(() => {
    loadPlan();
  }, []);

  const loadPlan = async () => {
    try {
      setLoading(true);
      setError("");
      const plans = await yearPlanAPI.getAllPlans();
      
      if (plans && plans.length > 0) {
        // Load first plan
        setPlan({
          ...plans[0],
          goals: plans[0].goals || [],
          pending: plans[0].pending || [],
          achievements: plans[0].achievements || []
        });
      } else {
        // Create new plan if none exists
        const newPlan = {
          goals: [],
          pending: [],
          achievements: []
        };
        const createdPlan = await yearPlanAPI.createPlan(newPlan);
        setPlan({
          ...createdPlan,
          goals: createdPlan.goals || [],
          pending: createdPlan.pending || [],
          achievements: createdPlan.achievements || []
        });
      }
    } catch (err) {
      setError("Failed to load plan: " + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const updatedPlan = { ...plan };
    const items = updatedPlan[activeTab];
    items.push(inputValue);
    updatedPlan[activeTab] = items;

    try {
      const updated = await yearPlanAPI.updatePlan(plan.id, updatedPlan);
      setPlan({
        ...updated,
        goals: updated.goals || [],
        pending: updated.pending || [],
        achievements: updated.achievements || []
      });
      setInputValue("");
    } catch (err) {
      setError("Failed to add item: " + err.message);
      console.error(err);
    }
  };

  const deleteItem = async (index) => {
    const updatedPlan = { ...plan };
    const items = updatedPlan[activeTab];
    items.splice(index, 1);
    updatedPlan[activeTab] = items;

    try {
      const updated = await yearPlanAPI.updatePlan(plan.id, updatedPlan);
      setPlan({
        ...updated,
        goals: updated.goals || [],
        pending: updated.pending || [],
        achievements: updated.achievements || []
      });
    } catch (err) {
      setError("Failed to delete item: " + err.message);
      console.error(err);
    }
  };

  const moveItem = async (index, from, to) => {
    const updatedPlan = { ...plan };
    const item = updatedPlan[from][index];
    
    updatedPlan[from].splice(index, 1);
    updatedPlan[to].push(item);

    try {
      const updated = await yearPlanAPI.updatePlan(plan.id, updatedPlan);
      setPlan({
        ...updated,
        goals: updated.goals || [],
        pending: updated.pending || [],
        achievements: updated.achievements || []
      });
    } catch (err) {
      setError("Failed to move item: " + err.message);
      console.error(err);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="App">
      <h1>Year Plan Manager</h1>
      
      <ErrorMessage error={error} />
      <TabButtons activeTab={activeTab} setActiveTab={setActiveTab} plan={plan} />
      <AddItemForm 
        inputValue={inputValue} 
        setInputValue={setInputValue} 
        onSubmit={addItem}
        activeTab={activeTab}
      />
      <ItemList 
        items={plan[activeTab]} 
        activeTab={activeTab}
        onDelete={deleteItem}
        onMove={moveItem}
      />
    </div>
  );
}

export default App;
