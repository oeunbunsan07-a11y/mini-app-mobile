import { apiInstance } from "../core";

class TodoService {
  private apiInstance: any;

  constructor(apiInstance: any) {
    this.apiInstance = apiInstance;
  };

  getAll = async () => {
    const res = await this.apiInstance.get("/todos");
    return res.data;
  };

  createTodo = async (payload : any) => {
    const res = await this.apiInstance.post("/todos", payload);
    return res.data;
  }
};

export const todoService = new TodoService(apiInstance);
