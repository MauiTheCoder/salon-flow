// Base Entity class for local storage CRUD operations
class Entity {
  constructor(name) {
    this.name = name;
  }

  // Generate unique ID
  generateId() {
    return `${this.name.toLowerCase()}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Get all items from localStorage
  async list(sortBy = null) {
    try {
      const data = localStorage.getItem(this.name);
      let items = data ? JSON.parse(data) : [];

      // Sort if sortBy is provided
      if (sortBy) {
        const isDesc = sortBy.startsWith('-');
        const field = isDesc ? sortBy.substring(1) : sortBy;

        items.sort((a, b) => {
          const aVal = a[field];
          const bVal = b[field];

          if (aVal < bVal) return isDesc ? 1 : -1;
          if (aVal > bVal) return isDesc ? -1 : 1;
          return 0;
        });
      }

      return items;
    } catch (error) {
      console.error(`Error listing ${this.name}:`, error);
      return [];
    }
  }

  // Get single item by ID
  async get(id) {
    try {
      const items = await this.list();
      return items.find(item => item.id === id) || null;
    } catch (error) {
      console.error(`Error getting ${this.name} with id ${id}:`, error);
      return null;
    }
  }

  // Create new item
  async create(data) {
    try {
      const items = await this.list();
      const newItem = {
        ...data,
        id: this.generateId(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      items.push(newItem);
      localStorage.setItem(this.name, JSON.stringify(items));
      return newItem;
    } catch (error) {
      console.error(`Error creating ${this.name}:`, error);
      throw error;
    }
  }

  // Update existing item
  async update(id, data) {
    try {
      const items = await this.list();
      const index = items.findIndex(item => item.id === id);

      if (index === -1) {
        throw new Error(`${this.name} with id ${id} not found`);
      }

      items[index] = {
        ...items[index],
        ...data,
        id: items[index].id, // Preserve original ID
        created_at: items[index].created_at, // Preserve creation date
        updated_at: new Date().toISOString()
      };

      localStorage.setItem(this.name, JSON.stringify(items));
      return items[index];
    } catch (error) {
      console.error(`Error updating ${this.name} with id ${id}:`, error);
      throw error;
    }
  }

  // Delete item
  async delete(id) {
    try {
      const items = await this.list();
      const filteredItems = items.filter(item => item.id !== id);

      if (items.length === filteredItems.length) {
        throw new Error(`${this.name} with id ${id} not found`);
      }

      localStorage.setItem(this.name, JSON.stringify(filteredItems));
      return true;
    } catch (error) {
      console.error(`Error deleting ${this.name} with id ${id}:`, error);
      throw error;
    }
  }

  // Bulk create (for seeding data)
  async bulkCreate(dataArray) {
    try {
      const items = await this.list();
      const newItems = dataArray.map(data => ({
        ...data,
        id: data.id || this.generateId(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }));

      items.push(...newItems);
      localStorage.setItem(this.name, JSON.stringify(items));
      return newItems;
    } catch (error) {
      console.error(`Error bulk creating ${this.name}:`, error);
      throw error;
    }
  }
}

// Create entity instances
export const Client = new Entity('Client');
export const Staff = new Entity('Staff');
export const Service = new Entity('Service');
export const Appointment = new Entity('Appointment');
