
import os

path = '/Users/bahmamadou/Desktop/GRH-ADMIN/frontend/react/template/src/feature-module/components/pages/Peoples-Teams-module/employees/employee-details/employeeDetails.tsx'

with open(path, 'r') as f:
    lines = f.readlines()

# Find the first closure
closure_idx = -1
for i, line in enumerate(lines):
    if line.strip() == '};' and lines[i-1].strip() == ');':
        closure_idx = i
        break

if closure_idx != -1:
    print(f"Found closure at line {closure_idx+1}")
    
    # We keep up to closure_idx (inclusive)
    new_content = lines[:closure_idx+1]
    
    # Check if export default is already there
    has_export = False
    for line in new_content:
        if 'export default EmployeeDetails' in line:
            has_export = True
            break
            
    if not has_export:
        print("Appending export default")
        new_content.append('\nexport default EmployeeDetails;\n')
        
    with open(path, 'w') as f:
        f.writelines(new_content)
    print("File cleaned.")
else:
    print("Could not find closure pattern '); };'")
