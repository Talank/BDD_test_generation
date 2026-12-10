# Runs once in the runner image: a normal user, the ALToolbox package, then ALKiln's own setup (dainstall).
cd /app
DA=$SERVER_URL; KEY=$DOCASSEMBLE_DEVELOPER_API_KEY
curl -sf -X POST "$DA/api/user/new" -d "key=$KEY&email=$NORMAL_USER_EMAIL&password=$NORMAL_USER_PASSWORD&role=user" > /dev/null
curl -sf -X POST "$DA/api/package" -d "key=$KEY&pip=docassemble.ALToolbox" > /dev/null
for i in $(seq 1 60); do curl -sf "$DA/api/package?key=$KEY" | grep -q '"docassemble.ALToolbox"' && break; sleep 5; done
sleep 60                                                           # the server restarts after a package install
NORMAL_USER_API_KEY=$(curl -sf "$DA/api/secret?key=$KEY&username=$NORMAL_USER_EMAIL&password=$NORMAL_USER_PASSWORD" | tr -d '"')
npm run setup
echo "_PROJECT_NAME=$(node -e "console.log(require('./runtime_config.json').da_project_name)")" > /state/project.env
echo "NORMAL_USER_API_KEY=$NORMAL_USER_API_KEY" >> /state/project.env
cat /state/project.env
