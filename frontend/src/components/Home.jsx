import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import { apibaseurl, callApi, imgurl } from '../lib';
import ProgressBar from './ProgressBar';

const Home = () => {

    const navigate = useNavigate();

    const [fullname, setFullname] = useState("");

    const [isProgress, setIsProgress] = useState(false);

    const [selectedMenu, setSelectedMenu] =
        useState("Dashboard");

    const [users, setUsers] = useState([]);

    const [tasks, setTasks] = useState([]);

    const [roles, setRoles] = useState([]);

    const [menus, setMenus] = useState([]);

    const [selectedRole, setSelectedRole] =
        useState("");

    const [selectedMenuIds, setSelectedMenuIds] =
        useState([]);

    const [roleName, setRoleName] =
        useState("");

    const [menuName, setMenuName] =
        useState("");

    const [taskTitle, setTaskTitle] =
        useState("");

    const [taskDescription, setTaskDescription] =
        useState("");

    const [taskUser, setTaskUser] =
        useState("");

    const [taskStatus, setTaskStatus] =
        useState("Not Started");

    const [taskPriority, setTaskPriority] =
        useState("Medium Priority");

    const [taskDueDate, setTaskDueDate] =
        useState("");

    const [taskRemarks, setTaskRemarks] =
        useState("");

    const [profileData, setProfileData] = useState({
        fullname: "",
        email: "",
        phone: ""
    });

    const [oldPassword, setOldPassword] =
        useState("");

    const [newPassword, setNewPassword] =
        useState("");

    // Handle JWT Token navigation
    useEffect(() => {
        if(selectedMenu === "JWT Token"){
            navigate("/jwt");
            setSelectedMenu("Dashboard");
        }
    }, [selectedMenu, navigate]);

    const staticMenus = [

        {
            mid:1,
            menu:"Dashboard",
            icon:"dashboard.png"
        },

        {
            mid:2,
            menu:"Task Manager",
            icon:"taskmanager.png"
        },

        {
            mid:3,
            menu:"User Manager",
            icon:"usermanager.png"
        },

        {
            mid:4,
            menu:"My Profile",
            icon:"myprofile.png"
        },

        {
            mid:5,
            menu:"Roles",
            icon:"usermanager.png"
        },

        {
            mid:6,
            menu:"JWT Token",
            icon:"dashboard.png"
        }
    ];

    function logout(){

        localStorage.clear();

        window.location.replace("/");
    }

    function loadUinfo(res){

        setIsProgress(false);

        if(res.code !== 200)
            return;

        setFullname(res.fullname);

        setProfileData({
            fullname: res.fullname || "",
            email: res.email || "",
            phone: res.phone || ""
        });
    }

    async function loadUsers(){

        try{

            const response = await fetch(
                "http://localhost:8003/authservice/listusers"
            );

            const data = await response.json();

            if(data.code === 200){

                setUsers(data.data || []);
            }

        }catch(error){

            console.error(error);
        }
    }

    async function updateUserStatus(id,status){

        try{

            const response = await fetch(

                `http://localhost:8003/authservice/updatestatus/${id}/${status}`,

                {
                    method:"POST"
                }
            );

            const data = await response.json();

            if(data.code === 200){

                loadUsers();
            }

        }catch(error){

            console.error(error);
        }
    }

    async function loadTasks(){

        try{

            const response = await fetch(
                "http://localhost:8003/taskservice/tasks"
            );

            const data = await response.json();

            if(data.code === 200){

                setTasks(data.data || []);
            }

        }catch(error){

            console.error(error);
        }
    }

    async function loadRoles(){

        try{

            const response = await fetch(
                "http://localhost:8003/authservice/roles"
            );

            const data = await response.json();

            if(data.code === 200){

                setRoles(data.data || []);
            }

        }catch(error){

            console.error(error);
        }
    }

    async function loadMenus(){

        try{

            const response = await fetch(
                "http://localhost:8003/authservice/menus"
            );

            const data = await response.json();

            if(data.code === 200){

                setMenus(data.data || []);
            }

        }catch(error){

            console.error(error);
        }
    }

    async function addRole(){

        try{

            await fetch(
                "http://localhost:8003/authservice/roles",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({
                        rolename:roleName
                    })
                }
            );

            setRoleName("");

            loadRoles();

        }catch(error){

            console.error(error);
        }
    }

    async function addMenu(){

        try{

            await fetch(
                "http://localhost:8003/authservice/menus",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({
                        menu:menuName,
                        icon:"dashboard.png"
                    })
                }
            );

            setMenuName("");

            loadMenus();

        }catch(error){

            console.error(error);
        }
    }

    async function updateProfile(){

        try{

            const response = await fetch(
                "http://localhost:8003/authservice/updateprofile",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify(profileData)
                }
            );

            const data = await response.json();

            if(data.code === 200){

                alert("Profile Updated");

                setFullname(profileData.fullname);
            }

        }catch(error){

            console.error(error);
        }
    }

    async function changePassword(){

        try{

            const response = await fetch(
                "http://localhost:8003/authservice/changepassword",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({

                        oldpassword: oldPassword,
                        newpassword: newPassword
                    })
                }
            );

            const data = await response.json();

            if(data.code === 200){

                alert("Password Changed");

                setOldPassword("");
                setNewPassword("");
            }

            else{

                alert(data.message);
            }

        }catch(error){

            console.error(error);
        }
    }

    async function saveRoleMapping(){

        try{

            await fetch(
                "http://localhost:8003/authservice/rolesmapping",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({

                        role:Number(selectedRole),

                        mids:selectedMenuIds
                    })
                }
            );

            alert("Role mapping saved");

        }catch(error){

            console.error(error);
        }
    }

    function toggleMenu(mid){

        if(selectedMenuIds.includes(mid)){

            setSelectedMenuIds(

                selectedMenuIds.filter(
                    (id)=>id !== mid
                )
            );

        }else{

            setSelectedMenuIds([
                ...selectedMenuIds,
                mid
            ]);
        }
    }

    async function addTask(){

        try{

            const response = await fetch(
                "http://localhost:8003/taskservice/tasks",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({

                        title:taskTitle,

                        description:taskDescription,

                        assignedto:taskUser,

                        status:taskStatus,

                        priority:taskPriority,

                        duedate:taskDueDate,

                        remarks:taskRemarks
                    })
                }
            );

            const data = await response.json();

            if(data.code === 200){

                loadTasks();

                setTaskTitle("");

                setTaskDescription("");

                setTaskUser("");

                setTaskStatus("Not Started");

                setTaskPriority("Medium Priority");

                setTaskDueDate("");

                setTaskRemarks("");
            }

        }catch(error){

            console.error(error);
        }
    }

    async function deleteTask(id){

        try{

            const response = await fetch(
                `http://localhost:8003/taskservice/tasks/${id}`,
                {
                    method:"DELETE"
                }
            );

            const data = await response.json();

            if(data.code === 200){

                loadTasks();
            }

        }catch(error){

            console.error(error);
        }
    }

    function handleMenuClick(menu){

        setSelectedMenu(menu.menu);

        if(menu.menu === "User Manager"){

            loadUsers();
        }

        if(menu.menu === "Task Manager"){

            loadUsers();

            loadTasks();
        }

        if(menu.menu === "Roles"){

            loadRoles();

            loadMenus();
        }
    }

    useEffect(()=>{

        const token =
            localStorage.getItem("token");

        if(!token){

            logout();
        }

        else{

            callApi(
                "GET",
                apibaseurl + "/authservice/uinfo",
                null,
                null,
                loadUinfo,
                token
            );

            loadRoles();
            loadMenus();
            loadUsers();
            loadTasks();
        }

    },[]);

    function renderContent(){

        if(selectedMenu === "JWT Token"){
            return null;
        }

        if(selectedMenu === "Task Manager")

        return(

            <div className='task-manager'>

                <h2>Task Manager</h2>

                <div className='task-card'>

                    <h3>Add New Task</h3>

                    <div className='task-form'>

                        <input
                            type='text'
                            placeholder='Task Name'
                            value={taskTitle}
                            onChange={(e)=>
                                setTaskTitle(e.target.value)
                            }
                        />

                        <input
                            type='text'
                            placeholder='Task Description'
                            value={taskDescription}
                            onChange={(e)=>
                                setTaskDescription(e.target.value)
                            }
                        />

                        <button onClick={addTask}>
                            Add Task
                        </button>

                    </div>

                </div>

                <div className='task-card'>

                    <h3>Assign Task To User</h3>

                    <div className='task-form'>

                        <select
                            value={taskUser}
                            onChange={(e)=>
                                setTaskUser(e.target.value)
                            }
                        >

                            <option value="">
                                Select User
                            </option>

                            {
                                users.map((user,index)=>(

                                    <option
                                        key={index}
                                        value={user.fullname}
                                    >
                                        {user.fullname}
                                    </option>
                                ))
                            }

                        </select>

                        <select
                            value={taskStatus}
                            onChange={(e)=>
                                setTaskStatus(e.target.value)
                            }
                        >

                            <option>
                                Not Started
                            </option>

                            <option>
                                In Progress
                            </option>

                            <option>
                                Completed
                            </option>

                        </select>

                        <select
                            value={taskPriority}
                            onChange={(e)=>
                                setTaskPriority(e.target.value)
                            }
                        >

                            <option>
                                Low Priority
                            </option>

                            <option>
                                Medium Priority
                            </option>

                            <option>
                                High Priority
                            </option>

                        </select>

                        <input
                            type='date'
                            value={taskDueDate}
                            onChange={(e)=>
                                setTaskDueDate(e.target.value)
                            }
                        />

                        <input
                            type='text'
                            placeholder='Remarks'
                            value={taskRemarks}
                            onChange={(e)=>
                                setTaskRemarks(e.target.value)
                            }
                        />

                        <button onClick={addTask}>
                            Assign Task
                        </button>

                    </div>

                </div>

                <div className='task-card'>

                    <h3>Task List</h3>

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Task</th>

                                <th>Description</th>

                                <th>Assigned</th>

                                <th>Status</th>

                                <th>Priority</th>

                                <th>Due Date</th>

                                <th>Delete</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                tasks.map((task,index)=>(

                                    <tr key={index}>

                                        <td>{task.tid}</td>

                                        <td>{task.title}</td>

                                        <td>{task.description}</td>

                                        <td>{task.assignedto}</td>

                                        <td>{task.status}</td>

                                        <td>{task.priority}</td>

                                        <td>{task.duedate}</td>

                                        <td>

                                            <button
                                                onClick={()=>
                                                    deleteTask(task.tid)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>
                                ))
                            }

                        </tbody>

                    </table>

                </div>

            </div>
        );

        if(selectedMenu === "User Manager")

        return(

            <div className='user-manager'>

                <h2>User Manager</h2>

                <button onClick={loadUsers}>
                    Refresh
                </button>

                <table>

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Phone</th>

                            <th>Role</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            users.map((user,index)=>(

                                <tr key={index}>

                                    <td>{user.fullname}</td>

                                    <td>{user.email}</td>

                                    <td>{user.phone}</td>

                                    <td>{user.role}</td>

                                    <td>

                                        {
                                           user.status === 1 ||
user.status === "1" ||
user.status === true ||
user.status === "Active"

                                            ?

                                            <button
                                                className="active-btn"
                                                onClick={() =>
                                                    updateUserStatus(user.id,0)
                                                }
                                            >
                                                Active
                                            </button>

                                            :

                                            <button
                                                className="inactive-btn"
                                                onClick={() =>
                                                    updateUserStatus(user.id,1)
                                                }
                                            >
                                                Inactive
                                            </button>
                                        }

                                    </td>

                                </tr>
                            ))
                        }

                    </tbody>

                </table>

            </div>
        );
if(selectedMenu === "My Profile")

return(

    <div className='profile-page'>

        {/* PROFILE DETAILS */}

        <div className='profile-card'>

            <div className='profile-top'>

                <div className='profile-avatar'>

                    {
                        fullname
                        ? fullname.charAt(0).toUpperCase()
                        : "U"
                    }

                </div>

                <div>

                    <h2>{fullname}</h2>

                    <p>{profileData.email}</p>

                </div>

            </div>

            <h3>Edit Profile</h3>

            <input
                type='text'
                placeholder='Full Name'
                value={profileData.fullname}
                onChange={(e)=>

                    setProfileData({

                        ...profileData,

                        fullname:e.target.value
                    })
                }
            />

            <input
                type='email'
                placeholder='Email Address'
                value={profileData.email}
                onChange={(e)=>

                    setProfileData({

                        ...profileData,

                        email:e.target.value
                    })
                }
            />

            <input
                type='text'
                placeholder='Phone Number'
                value={profileData.phone}
                onChange={(e)=>

                    setProfileData({

                        ...profileData,

                        phone:e.target.value
                    })
                }
            />

            <button onClick={updateProfile}>
                Update Profile
            </button>

        </div>

        {/* SECURITY */}

        <div className='profile-card'>

            <h3>Security Settings</h3>

            <input
                type='password'
                placeholder='Old Password'
                value={oldPassword}
                onChange={(e)=>
                    setOldPassword(e.target.value)
                }
            />

            <input
                type='password'
                placeholder='New Password'
                value={newPassword}
                onChange={(e)=>
                    setNewPassword(e.target.value)
                }
            />

            <button onClick={changePassword}>
                Change Password
            </button>

            <div className='profile-info-box'>

                <h4>Account Information</h4>

                <p>
                    <strong>Username:</strong>
                    {" "}
                    {fullname}
                </p>

                <p>
                    <strong>Email:</strong>
                    {" "}
                    {profileData.email}
                </p>

                <p>
                    <strong>Phone:</strong>
                    {" "}
                    {profileData.phone}
                </p>

                <p>
                    <strong>Total Tasks:</strong>
                    {" "}
                    {tasks.length}
                </p>

            </div>

        </div>

    </div>
);

        if(selectedMenu === "Roles")

        return(

            <div className='roles-page'>

                <h2>Roles Management</h2>

                <div className='role-section'>

                    <h3>Add New Role</h3>

                    <input
                        placeholder='Role Name'
                        value={roleName}
                        onChange={(e)=>
                            setRoleName(e.target.value)
                        }
                    />

                    <button onClick={addRole}>
                        Add Role
                    </button>

                </div>

                <div className='menu-section'>

                    <h3>Add New Menu</h3>

                    <input
                        placeholder='Menu Name'
                        value={menuName}
                        onChange={(e)=>
                            setMenuName(e.target.value)
                        }
                    />

                    <button onClick={addMenu}>
                        Add Menu
                    </button>

                </div>

                <div className='mapping-section'>

                    <h3>
                        Map Menus With Roles
                    </h3>

                    <select
                        value={selectedRole}
                        onChange={(e)=>
                            setSelectedRole(e.target.value)
                        }
                    >

                        <option value="">
                            Select Role
                        </option>

                        {
                            roles.map((role,index)=>(

                                <option
                                    key={index}
                                    value={role.role}
                                >
                                    {role.rolename}
                                </option>
                            ))
                        }

                    </select>

                    <div className='mapping-list'>

                        {
                            menus.map((menu,index)=>(

                                <label
                                    key={index}
                                    className='mapping-item'
                                >

                                    <input
                                        type='checkbox'

                                        checked={
                                            selectedMenuIds.includes(
                                                menu.mid
                                            )
                                        }

                                        onChange={()=>
                                            toggleMenu(menu.mid)
                                        }
                                    />

                                    {menu.menu}

                                </label>
                            ))
                        }

                    </div>

                    <button onClick={saveRoleMapping}>
                        Save Mapping
                    </button>

                </div>

            </div>
        );

        return(

            <div className='dashboard-page'>

                <h2>Dashboard</h2>

                <p>
                    Welcome {fullname}
                </p>

                <div className='dashboard-cards'>

                    <div className='dashboard-card'>
                        <h3>Total Users</h3>
                        <p>{users.length}</p>
                    </div>

                    <div className='dashboard-card'>
                        <h3>Total Roles</h3>
                        <p>{roles.length}</p>
                    </div>

                    <div className='dashboard-card'>
                        <h3>Total Menus</h3>
                        <p>{menus.length}</p>
                    </div>

                    <div className='dashboard-card'>
                        <h3>Total Tasks</h3>
                        <p>{tasks.length}</p>
                    </div>

                </div>

            </div>
        );
    }

    return(

        <div className='home'>

            <div className='home-header'>

                <img
                    src="/logo.png"
                    alt=''
                />

                <div className='info'>

                    {fullname}

                    <img
                        src="/shutdown.png"
                        alt=''
                        onClick={logout}
                    />

                </div>

            </div>

            <div className='home-workspace'>

                <div className='home-menus'>

                    <ul>

                        {
                            staticMenus.map((menu,index)=>(

                                <li
                                    key={index}

                                    className={
                                        selectedMenu === menu.menu
                                        ? "active"
                                        : ""
                                    }

                                    onClick={()=>
                                        handleMenuClick(menu)
                                    }
                                >

                                    <img
                                        src={
                                            imgurl + menu.icon
                                        }
                                        alt=''
                                    />

                                    <span>
                                        {menu.menu}
                                    </span>

                                </li>
                            ))
                        }

                    </ul>

                </div>

                <div className='home-content'>

                    <div className='content-title'>
                        {selectedMenu}
                    </div>

                    {renderContent()}

                </div>

            </div>

            <div className='home-footer'>

                Copyright @ 2026 all rights reserved by Naveen Sai-2500030743

            </div>

            <ProgressBar
                isProgress={isProgress}
            />

        </div>
    );
}

export default Home;