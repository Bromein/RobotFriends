import React from 'react'
import CardList from './CardList'
import SearchBox from './SearchBox'
import { robots } from './robots';


const App = () => {
    return (
        <main className="tc">
            <h1>RobotFriends</h1>
            <SearchBox />
            <CardList robots={robots} />
        </main>
    )
}

export default App;