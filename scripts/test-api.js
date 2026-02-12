const API_URL = 'http://localhost:5000/api/v1';

async function testAPI() {
    console.log('--- Starting API Test ---');

    // 1. Signup
    const email = `testuser${Date.now()}@example.com`;
    const password = 'password123';
    const name = 'Test User';

    console.log(`\n1. Testing Signup (${email})...`);
    let token;
    try {
        const res = await fetch(`${API_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
            console.error('Error Details:', data);
            throw new Error(data.message || 'Signup failed');
        }
        token = data.token;
        console.log('✅ Signup Successful. Token received.');
    } catch (error) {
        console.error('❌ Signup Failed:', error.message);
        return;
    }

    // 2. Login (Optional since signup returns token, but good to test)
    console.log('\n2. Testing Login...');
    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Login failed');
        console.log('✅ Login Successful.');
        // Update token just in case
        token = data.token;
    } catch (error) {
        console.error('❌ Login Failed:', error.message);
    }

    // 3. Create Task
    console.log('\n3. Testing Create Task...');
    let taskId;
    try {
        const res = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ title: 'Test Task', description: 'This is a test task' }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Create Task failed');
        taskId = data._id;
        console.log(`✅ Task Created: ${data.title} (${taskId})`);
    } catch (error) {
        console.error('❌ Create Task Failed:', error.message);
        return;
    }

    // 4. Get Tasks
    console.log('\n4. Testing Get Tasks...');
    try {
        const res = await fetch(`${API_URL}/tasks`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Get Tasks failed');
        console.log(`✅ Tasks Retrieved: ${data.length} task(s) found.`);
        const found = data.find(t => t._id === taskId);
        if (found) console.log('✅ Created task found in list.');
        else console.error('❌ Created task NOT found in list.');
    } catch (error) {
        console.error('❌ Get Tasks Failed:', error.message);
    }

    // 5. Delete Task
    console.log('\n5. Testing Delete Task...');
    try {
        const res = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            },
        });
        if (!res.ok) {
            const data = await res.json();
            throw new Error(data.message || 'Delete Task failed');
        }
        console.log('✅ Task Deleted.');
    } catch (error) {
        console.error('❌ Delete Task Failed:', error.message);
    }

    console.log('\n--- API Test Completed ---');
}

testAPI();
