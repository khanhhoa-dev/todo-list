// Hàm xử lý "html" từ mảng thành một chuỗi để tiện render ra màn hình
export default function html([first,...strings],...values){
    return values.reduce((acc,cur)=>{
        return acc.concat(cur, strings.shift())
    },[first])
    .filter(x => x && x !== true || x === 0)
    .join('');
}


// Tạo ra hàm "createStore", để lưu trữ toàn bộ state(tình trạng) của ứng dụng
export function createStore(reducer){
    let state = reducer();
    const roots = new Map();

    function render(){
        for(const [root, component] of roots){
            const output = component();
            root.innerHTML = output;
        }
    }
    return {
         // Hàm attach giúp gán component vào root và gọi render để hiển thị lên màn hình
        attach(component, root){
            roots.set(root,component);
            render()
        },
        // Hàm connect giúp tạo ra một component mới có thể tự động nhận state mới mỗi khi cập nhật
        connect(seletor = state => state){
            return component => (props,...args) =>
                component(Object.assign({}, props, seletor(state), ...args))
        },
        // Hàm dispatch giúp cập nhật state mới bằng cách gọi reducer và sau đó render lại giao diện
        dispatch(action, ...args){
            state = reducer(state, action, args)
            render()
        }
    }
}
