import React from 'react';

const SimulationChangeSingleView = () => {
    const data = [
        { id: 1, name: 'Component A', change: '+10%' },
        { id: 2, name: 'Component B', change: '-5%' },
        { id: 3, name: 'Component C', change: '+2%' },
    ];

    return (
        <div>
            <h1>Simulation Change By Component</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Change</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.change}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SimulationChangeSingleView;