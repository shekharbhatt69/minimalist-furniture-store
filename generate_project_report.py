from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import nsdecls
from docx.oxml import parse_xml
import datetime
import os

def create_document():
    document = Document()
    
    # Styles
    style = document.styles['Normal']
    font = style.font
    font.name = 'Times New Roman'
    font.size = Pt(12)

    # Title Page
    title = document.add_heading('A Furniture E-Commerce Web Application for COURTS', 0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run('\n\nStudent Name: Shekhar Bhatt\n').bold = True
    p.add_run(f'Date: {datetime.datetime.now().strftime("%B %d, %Y")}')
    document.add_page_break()

    # 1. Introduction
    document.add_heading('1. Introduction', level=1)
    document.add_paragraph(
        'Electronic commerce, or e-commerce, has revolutionized the retail industry by enabling businesses to transact with customers through digital channels. '
        'This project presents the design and development of a frontend web application for "COURTS," a furniture retailer. '
        'The primary objective is to develop a responsive, single-page application (SPA) that simulates a premium furniture shopping experience, '
        'demonstrating the capability to construct complex, interactive user interfaces without backend dependency.'
    )

    # 2. Project Overview
    document.add_heading('2. Project Overview', level=1)
    document.add_paragraph(
        'The "Oil Project E-Commerce" system is a frontend-only React web application designed to facilitate the browsing and purchasing of luxury furniture items. '
        'The system operates using mock data to simulate a live inventory.'
    )
    
    document.add_heading('User Roles', level=2)
    p = document.add_paragraph()
    p.add_run('Customer: ').bold = True
    p.add_run('Can register, login, browse products, perform direct purchases, view history, and submit reviews.')
    
    p = document.add_paragraph()
    p.add_run('Admin: ').bold = True
    p.add_run('Responsible for inventory management (CRUD) and viewing sales analytics.')

    # 3. Technologies Used
    document.add_heading('3. Technologies, Frameworks, and Libraries Used', level=1)
    
    technologies = [
        ('React.js (v19)', 'Core library for building user interfaces.'),
        ('HTML5 & CSS3', 'Fundamental web structure and styling.'),
        ('Tailwind CSS (v4)', 'Utility-first CSS framework for rapid UI development.'),
        ('JavaScript (ES6+)', 'Primary programming language.'),
        ('jsPDF & AutoTable', 'Client-side PDF generation for receipts.'),
        ('React Router DOM (v7)', 'Routing library for SPA navigation.'),
        ('Lucide React', 'Icon library.'),
        ('Recharts', 'Charting library for analytics.'),
        ('Browser Geolocation API', 'Native API for the store locator feature.')
    ]
    
    # Create list
    for tech, desc in technologies:
        p = document.add_paragraph(style='List Bullet')
        p.add_run(tech).bold = True
        p.add_run(f': {desc}')

    # 4. Justification
    document.add_heading('4. Justification of Technology Choices', level=1)
    
    document.add_heading('4.1 React.js (Component-Based Architecture)', level=2)
    document.add_paragraph(
        'React.js was chosen due to its Virtual DOM (VDOM) and reconciliation algorithm, which efficiently updates the UI by minimizing direct DOM manipulations. '
        'This results in superior performance for dynamic e-commerce interfaces. '
        """Its component-based architecture promotes the "Don't Repeat Yourself" (DRY) principle, enabling code reusability and simplified maintenance. """
        'Furthermore, React enforces unidirectional data flow, making state changes predictable and easier to debug.'
    )

    document.add_heading('4.2 Tailwind CSS (Utility-First Styling)', level=2)
    document.add_paragraph(
        'Tailwind CSS was selected for its utility-first methodology, providing granular control over design without the generic "bootstrap look". '
        'It facilitates rapid prototyping by eliminating context switching between files. '
        'Crucially, its "Tree Shaking" capability removes unused CSS in production, resulting in exceptionally small bundle sizes and faster load times.'
    )

    document.add_heading('4.3 SPA Architecture & Vite', level=2)
    document.add_paragraph(
        'The Single Page Application (SPA) architecture provides a native-app-like experience with seamless page transitions. '
        'Vite was employed as the build tool for its use of native ES Modules, enabling instant server start-up and Hot Module Replacement (HMR), significantly boosting developer productivity.'
    )

    # 5. Setup
    document.add_heading('5. System Setup and Installation Guide', level=1)
    steps = [
        "Clone the repository: `git clone <repo>`",
        "Navigate to directory: `cd oil-project-ecommerce`",
        "Install dependencies: `npm install`",
        "Start server: `npm run dev`",
        "Access via browser at `http://localhost:5173`"
    ]
    for step in steps:
        document.add_paragraph(step, style='List Number')

    # 6. Functionalities
    document.add_heading('6. System Functionalities', level=1)
    
    document.add_heading('6.1 Customer Functions', level=2)
    cust_funcs = [
        "Registration & Login (Mock Auth)",
        "Product Browsing & Real-time Filtering",
        "Product Details View",
        "Direct Purchase Flow (No Cart)",
        "PDF Receipt Generation",
        "Order History Dashboard",
        "Product Reviews",
        "Store Locator (Geolocation API)"
    ]
    for func in cust_funcs:
        document.add_paragraph(func, style='List Bullet')

    document.add_heading('6.2 Admin Functions', level=2)
    admin_funcs = [
        "Product Management (Add/Edit/Delete)",
        "Sales Reporting (Visual Charts)"
    ]
    for func in admin_funcs:
        document.add_paragraph(func, style='List Bullet')

    # 7. Code Explanation
    document.add_heading('7. Code Explanation for Main Functions', level=1)
    
    explanations = [
        ("User Authentication", "Implemented using React Context API. The Login component captures input and validates against a mock registry, persisting the session in localStorage."),
        ("Product Listing", "Utilizes useState and useEffect hooks to filter the product array in real-time based on search terms and category selection."),
        ("Payment Simulation", "Simulates a payment gateway latency using setTimeout. On confirmation, an order object comes created and stored, bypassing a traditional backend."),
        ("Receipt Generation", "Uses jsPDF to programmatically construct a PDF consisting of the order details, date, and total amount, enabling immediate download."),
        ("Sales Report Logic", "Aggregates mock order data, grouping revenues by date intervals to populate the Recharts visualizations.")
    ]
    
    for title, text in explanations:
        document.add_heading(title, level=2)
        document.add_paragraph(text)

    # 8. Screenshots
    document.add_heading('8. Screenshots of the Developed System', level=1)
    
    screenshots = [
        ("Homepage", "/Users/shekharbhatt/.gemini/antigravity/brain/f8270466-224c-4b46-9365-663a50ca7855/landing_page_1769923212946.png"),
        ("Registration", "/Users/shekharbhatt/.gemini/antigravity/brain/f8270466-224c-4b46-9365-663a50ca7855/register_page_1769954575464.png"),
        ("Login Page", "/Users/shekharbhatt/.gemini/antigravity/brain/f8270466-224c-4b46-9365-663a50ca7855/login_page_1769923233659.png"),
        ("Product Browsing", "/Users/shekharbhatt/.gemini/antigravity/brain/f8270466-224c-4b46-9365-663a50ca7855/products_page_1769923274277.png"),
        ("Purchase Flow", "/Users/shekharbhatt/.gemini/antigravity/brain/f8270466-224c-4b46-9365-663a50ca7855/purchase_flow_1769923348233.png"),
        ("User Dashboard", "/Users/shekharbhatt/.gemini/antigravity/brain/f8270466-224c-4b46-9365-663a50ca7855/user_dashboard_1769954726221.png"),
        ("Store Locator", "/Users/shekharbhatt/.gemini/antigravity/brain/f8270466-224c-4b46-9365-663a50ca7855/store_locator_1769954566656.png"),
        ("Admin Dashboard", "/Users/shekharbhatt/.gemini/antigravity/brain/f8270466-224c-4b46-9365-663a50ca7855/admin_dashboard_real_1769954842971.png")
    ]
    
    for title, path in screenshots:
        document.add_heading(title, level=2)
        if os.path.exists(path):
            try:
                document.add_picture(path, width=Inches(6.0))
            except Exception as e:
                document.add_paragraph(f"[Error loading image: {e}]")
        else:
            document.add_paragraph(f"[Image not found at {path}]")
        document.add_paragraph() 

    # 9. Evaluation
    document.add_heading('9. Evaluation of Technologies Used', level=1)
    document.add_paragraph("Critically evaluating the chosen stack:")
    
    table = document.add_table(rows=1, cols=3)
    table.style = 'Table Grid'
    hdr_cells = table.rows[0].cells
    hdr_cells[0].text = 'Technology'
    hdr_cells[1].text = 'Strengths'
    hdr_cells[2].text = 'Limitations'
    
    eval_rows = [
        ("React.js", "Component reusability, Virtual DOM performance, strong ecosystem.", "Steep learning curve for hooks, client-side rendering delay."),
        ("Tailwind CSS", "Rapid prototyping, small bundle size, highly customizable.", "HTML clutter with utility classes, requires learning custom syntax."),
        ("jsPDF", "Immediate client-side feedback, no server load.", "Complex layout generation is verbose, limited font support.")
    ]
    
    for tech, str, lim in eval_rows:
        row_cells = table.add_row().cells
        row_cells[0].text = tech
        row_cells[1].text = str
        row_cells[2].text = lim

    # 10. Conclusion
    document.add_heading('10. Conclusion', level=1)
    document.add_paragraph(
        'This project successfully demonstrates the capability of modern frontend technologies. '
        'By leveraging React.js, Tailwind CSS, and client-side APIs, the application provides a robust e-commerce experience without a backend. '
        'Key innovations include the direct purchase flow and real-time geolocation services.'
    )

    # 11. References
    document.add_heading('11. References', level=1)
    refs = [
        "Facebook. (2024). React Documentation. Retrieved from https://react.dev/",
        "Tailwind Labs. (2024). Tailwind CSS Documentation. Retrieved from https://tailwindcss.com/",
        "PayPal. (2024). PayPal Developer Documentation. Retrieved from https://developer.paypal.com/",
        "Parallax. (2024). jsPDF Documentation. Retrieved from https://artskydj.github.io/jsPDF/docs/jsPDF.html"
    ]
    for ref in refs:
        p = document.add_paragraph(ref)
        p.paragraph_format.space_after = Pt(6)

    output_path = 'Project_Report.docx'
    document.save(output_path)
    print(f"Academic Report saved as {output_path}")

if __name__ == '__main__':
    create_document()
