const API_BASE_URL = "http://localhost:8081/api";

// YearPlan API calls
const yearPlanAPI = {
  getAllPlans: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/yearplan`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching plans:", error);
      throw error;
    }
  },

  getPlanById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/yearplan/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching plan:", error);
      throw error;
    }
  },

  createPlan: async (planData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/yearplan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(planData),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Error creating plan:", error);
      throw error;
    }
  },

  updatePlan: async (id, planData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/yearplan/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(planData),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Error updating plan:", error);
      throw error;
    }
  },

  deletePlan: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/yearplan/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.status === 204 ? null : await response.json();
    } catch (error) {
      console.error("Error deleting plan:", error);
      throw error;
    }
  },
};

export default yearPlanAPI;
