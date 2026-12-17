
import { createStore } from 'vuex';

import { client } from '../lib/amplify';

function checkErrors(errors) {
  if (errors && errors.length > 0) {
    throw new Error(
      errors.map(error => error.message).join(', ')
    );
  }
}

const store = createStore({

  state: {
    tasks: [],
    loading: false
  },

  getters: {

    allTasks(state) {
      return state.tasks;
    },

    completedTasks(state) {
      return state.tasks.filter(task => task.completed);
    },

    pendingTasks(state) {
      return state.tasks.filter(task => !task.completed);
    }

  },

  mutations: {

    SET_TASKS(state, tasks) {
      state.tasks = tasks;
    },

    ADD_TASK(state, task) {
      state.tasks.push(task);
    },

    DELETE_TASK(state, taskId) {
      state.tasks = state.tasks.filter(
        task => task.id !== taskId
      );
    },

    UPDATE_TASK(state, updatedTask) {
      const index = state.tasks.findIndex(
        task => task.id === updatedTask.id
      );

      if (index !== -1) {
        state.tasks[index] = updatedTask;
      }
    },

    SET_LOADING(state, value) {
      state.loading = value;
    }

  },

  actions: {

    // READ TASKS
    async fetchTasks({ commit }) {

      commit('SET_LOADING', true);

      try {
        const allTasks = [];
        let nextToken;

        do {
          const result = await client.models.Task.list({
            nextToken
          });

          checkErrors(result.errors);

          allTasks.push(...(result.data || []));
          nextToken = result.nextToken;

        } while (nextToken);

        commit('SET_TASKS', allTasks);

      } finally {
        commit('SET_LOADING', false);
      }
    },

    // CREATE TASK
    async addTask({ commit }, task) {

      const result = await client.models.Task.create({
        title: task.title,
        completed: false
      });

      checkErrors(result.errors);

      if (!result.data) {
        throw new Error('Task was not created');
      }

      commit('ADD_TASK', result.data);

    },

    // DELETE TASK
    async deleteTask({ commit }, taskId) {

      const result = await client.models.Task.delete({
        id: taskId
      });

      checkErrors(result.errors);

      commit('DELETE_TASK', taskId);

    },

    // UPDATE TASK
    async toggleTask({ state, commit }, taskId) {

      const task = state.tasks.find(
        task => task.id === taskId
      );

      if (!task) return;

      const result = await client.models.Task.update({

        id: taskId,

        completed: !task.completed

      });

      checkErrors(result.errors);

      if (!result.data) {
        throw new Error('Task was not updated');
      }

      commit('UPDATE_TASK', result.data);

    }

  }

});

export default store;
