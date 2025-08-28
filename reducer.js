import Storage from "./util/localStorage.js"

const init = {
    todos: Storage.get(),
    filter: 'all',
    filters: {
        all: () => true,
        active: (todo) => !todo.completed,
        completed: (todo) => todo.completed
    },
    editIndex: null
}

const actions = {
    add({todos}, title){
        todos.push({
            title,
            completed: false,
        })
        Storage.set(todos)
    },
    remove({todos}, index){
        todos.splice(index, 1)
        Storage.set(todos)
    },
    toggle({todos}, index){
        const todo = todos[index]
        todo.completed = !todo.completed
        Storage.set(todos)
    },
    toggleAll({todos}, completed){
        todos.forEach(todo => todo.completed = completed)
        Storage.set(todos)
    },
    filterSelected(state, value){
        state.filter = value; 
    },
    clearCompleted(state){
        state.todos = state.todos.filter(state.filters.active)
        Storage.set(state.todos)
    },
    startEdit(state, index){
        state.editIndex = index;
    },
    endEdit(state, title){
        if(state.editIndex !== null){
            if(title){
                state.todos[state.editIndex].title = title
                Storage.set(state.todos)
            }else{
                this.remove(state, state.editIndex)
            }
            state.editIndex = null
        }
    },
    cancelEdit(state){
        state.editIndex = null;
    }
}

export default function reducer(state = init, action, args){
    actions[action] && actions[action](state, ...args)
    return state;
}