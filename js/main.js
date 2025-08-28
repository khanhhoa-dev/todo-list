import App from "../component/App.js"
import { attach } from '../store.js'

const main = document.querySelector('#root')

attach (App, main)
