
import { useState } from 'react';
import './App.css'
import { useQuery, useMutation, gql } from '@apollo/client'


const GET_USERS = gql`
  query {
    getUsers {
      id
      name
      age
      isMarried
    }
  }
`;

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      id
      name
      age
      isMarried
    }
  }
`;

const CREATE_USER = gql`
  mutation createUser($name: String!, $age: Int!, $isMarried: Boolean!) {
    createUser( name: $name, age: $age, isMarried: $isMarried ) {
      name
    }
  }
`;
function App() {

  const [newUser, setNewUser] = useState({});
 
  const {data: getUsersData, error: getUsersError, loading: getUsersLoading} = useQuery(GET_USERS);
  const {
    data: getUserByIdData,
    error: getUserByIdError,
    loading: getUserByIdLoading,
  } = useQuery(GET_USER_BY_ID, {
    variables: { id: "1" }, // Example ID, you can change it as needed
  });


  const [createUser] = useMutation(CREATE_USER);

  if (getUsersLoading) return <p>Loading...</p>;

  if (getUsersError) return <p>Error: {getUsersError.message}</p>;

  const handleCreateUser = async () => {

   createUser({
     variables: {
       name: newUser.name,
       age: Number(newUser.age),
       isMarried: newUser.isMarried === "true",
     },
     refetchQueries: [{ query: GET_USERS }], // refetch users after mutation
   });

    // try {
    //   const { data } = await createUser({
    //     variables: {
    //       name: newUser.name,
    //       age: parseInt(newUser.age, 10),
    //       isMarried: newUser.isMarried === 'true', // Convert to boolean
    //     },
    //     refetchQueries: [{ query: GET_USERS }], // Refetch users after mutation
    //   });
    //   console.log('User created:', data.createUser);
    // } catch (error) {
    //   console.error('Error creating user:', error);
    // }
  }

  return (
    <>
      <div>
        <h1>create user</h1>

        <div>
          <input
            placeholder="Name.."
            onChange={(e) =>
              setNewUser((prev) => ({ ...prev, name: e.target.value }))
            }
          />
          <input
            placeholder="Age.."
            type="number"
            onChange={(e) =>
              setNewUser((prev) => ({ ...prev, age: e.target.value }))
            }
          />
       
          <button onClick={handleCreateUser}>Create User</button>
        </div>
      </div>
      <h1>Users</h1>
      <div>
        {getUserByIdLoading ? (
          <p>Loading...</p>
        ) : (
          <>
            <h1>Choosen User</h1>

            <p style={{ color: "red" }}>{getUserByIdData.getUserById?.name}</p>
            <p>{getUserByIdData.getUserById?.age}</p>
            <p>{getUserByIdData.getUserById?.isMarried ? "Yes" : "No"}</p>
          </>
        )}
      </div>
      <div>
        {getUsersData.getUsers.map((user) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>Age: {user.age}</p>
            <p>Married: {user.isMarried ? "Yes" : "No"}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App
