export const MOCK_BATTLE_DATA = {
  problem: "Write a React component that fetches and displays a list of users from an API, handling loading and error states.",
  solution_A: `
Here is a possible solution using functional components and hooks:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};

export default UserList;
\`\`\`
`,
  solution_B: `
Here's a concise solution using the popular \`swr\` library, which is generally preferred for its caching and revalidation features:

\`\`\`jsx
import React from 'react';
import useSWR from 'swr';

const fetcher = url => fetch(url).then(res => res.json());

const UserList = () => {
  const { data: users, error, isLoading } = useSWR('https://jsonplaceholder.typicode.com/users', fetcher);

  if (isLoading) return <div>Loading users...</div>;
  if (error) return <div>Failed to load</div>;

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
};

export default UserList;
\`\`\`
`,
  judgement: {
    solution_A_score: 7,
    solution_B_score: 9,
    solution_A_reasoning: "Solution A is a solid, fundamental approach using built-in React hooks. It correctly handles the three main states (loading, error, success). However, it lacks advanced features like caching, retry logic, or deduping requests which are often necessary in production applications.",
    solution_B_reasoning: "Solution B leverages SWR, which is a modern best practice for data fetching in React. It provides a much cleaner API and automatically handles caching, revalidation, and other complex data synchronization problems right out of the box, leading to a drastically improved user experience and less boilerplate."
  }
};
