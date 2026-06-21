SECTION_DATA = {
    "Requirement Overview": {
        "id":"1",
        "required_fields": [
            "project_name"
        ],
        "generation_rule":"""-Generate the requirement overview based on the project summary. 
        - mention why the requirement cannot be done in native system, why do we need customization
        - keep it brief and in one paragraph 
        - Look at the references provided

        Reference 1:

        The requirement is to enable users to print 4x6 item labels and shipping labels directly from Sales Order records in NetSuite, eliminating the current manual process. NetSuite does not natively support generating custom-format labels from Sales Orders. The built-in print functionality does not provide the ability to produce per-line labels that combine data from both the Sales Order and linked Work Orders onto compact label stock. There is also no native mechanism to selectively print labels for specific item lines based on Work Order linkage.This solution introduces a custom label printing workflow that allows users to select which SO lines (those with linked Work Orders) to print as individual 4x6 item labels, and to generate a standalone 4x6 shipping label.

        """,

        "questions":[],

        
    },

    "Solution Overview": {
        "id":"2",
        "required_fields": [
            "project_name"
        ],
        "generation_rule":"""-Generate the Solution Overview based on the project summary. 
        - mention what is the solution that is to be done
        - keep the design around the script type if it is provided in the summary
        - keep it brief
        - Look at the references provided
        
        Reference 1:

        A scheduled/script-driven automation will search for invoices where Core Record is not empty and Core RMA Created? is false. For each qualifying invoice, the script will read the core record details and determine which core charge lines are eligible for RMA creation.
The automation will transform the invoice into an RMA, remove lines that are not related to core return processing, and replace each eligible core charge line with the corresponding non-inventory core item line that has already been linked on the core charge item record and has not been applied. The resulting RMA will preserve the commercial details that should remain unchanged, such as quantity and amount behavior, also where the customer is configured to have zero-value core handling. (this case also amount will be zero as that is on invoice)

After successful creation of the RMA, the automation shall update the original invoice and check the Core RMA Created? flag so that the same invoice is not processed again.


        """,

        "questions":[],

        
    },

    "Objective": {
        "id":"3",
        "required_fields": [
            "project_name"
        ],
        "generation_rule":"""-Generate the objectives for the solution based on the project summary. 
        - use bullet points if required
        - keep it brief
        - Look at the references provided 

        Reference 1:

        Add "Print Item Label" and "Print Shipping Label" buttons to the Sales Order record in View mode.
Display a selection UI showing only SO lines that have linked Work Orders, allowing users to choose which lines to print.
Generate 4x6 PDF item labels containing the Work Order number, Item ID, shipping address, and SO number for each selected line.
Generate a 4x6 PDF shipping label containing the SO number and full shipping address with a single click.
.

        """,

        "questions":[],

        
    },

     "Design": {
        "id":"4",
        "required_fields": [
            "project_name"
        ],
        "generation_rule":"""- Generate the requirement overview based on the project summary. 
        - mention why the requirement cannot be done in native system, why do we need customization
        - keep it brief and in one paragraph 
        - Look at the references provided
        - Give me row text donot add any headers or formatting 

        Reference 1:

        The requirement is to enable users to print 4x6 item labels and shipping labels directly from Sales Order records in NetSuite, eliminating the current manual process. NetSuite does not natively support generating custom-format labels from Sales Orders. The built-in print functionality does not provide the ability to produce per-line labels that combine data from both the Sales Order and linked Work Orders onto compact label stock. There is also no native mechanism to selectively print labels for specific item lines based on Work Order linkage.This solution introduces a custom label printing workflow that allows users to select which SO lines (those with linked Work Orders) to print as individual 4x6 item labels, and to generate a standalone 4x6 shipping label.

        """,

        "questions":[],

        
    },

    "Solution Assumptions": {
        "id":"5",
        "required_fields": [
            "project_name"
        ],
        "generation_rule":"""- Generate the Solution Assumptions based on the project summary. 
        - Solution Assumptions should be something that should be there in the sytem for the solution to work
        - Dont add unecessary detials or obvious detials e.g "script should be deployed in the system" , only add it if it is super important e.g "Client script solution will work only when user interacts with the system will not work on csv import"
        - Look at the references provided
        - Add N/A if there are not any solution assumption you can think of

        Reference 1:

        Only invoices with Core Record populated and Core RMA Created? unchecked are eligible for processing.
The core record contains enough information to determine which invoice lines are eligible for RMA creation and which core lines were already consumed by banked cores.
The linked core item already exists on the core charge item record before the invoice is processed.
If a customer has banked cores applied, those core charge lines must be excluded from the RMA because no return document is required for that value.
If a customer preference keeps the core charge at zero but still requires the core balance to be maintained, the RMA must still be created with zero-value lines.
The script can transform an invoice to RMA using standard NetSuite transformation and then clean up the transaction lines as required.
The invoice must remain the source of truth for final completion status by checking Core RMA Created? after successful RMA creation.


        """,

        "questions":[],

        
    },

    "Automation": {
        "id":"1",
        "required_fields": [
            "project_name"
        ],
        "generation_rule":"""- Generate the requirement overview based on the project summary. 
        - mention why the requirement cannot be done in native system, why do we need customization
        - keep it brief and in one paragraph 
        - Look at the references provided
        - Give me row text donot add any headers or formatting 

        Reference 1:

        The requirement is to enable users to print 4x6 item labels and shipping labels directly from Sales Order records in NetSuite, eliminating the current manual process. NetSuite does not natively support generating custom-format labels from Sales Orders. The built-in print functionality does not provide the ability to produce per-line labels that combine data from both the Sales Order and linked Work Orders onto compact label stock. There is also no native mechanism to selectively print labels for specific item lines based on Work Order linkage.This solution introduces a custom label printing workflow that allows users to select which SO lines (those with linked Work Orders) to print as individual 4x6 item labels, and to generate a standalone 4x6 shipping label.

        """,

        "questions":[],

        
    },

     "Script Deployment": {
        "id":"1",
        "required_fields": [
            "project_name"
        ],
        "generation_rule":"""- Generate the requirement overview based on the project summary. 
        - mention why the requirement cannot be done in native system, why do we need customization
        - keep it brief and in one paragraph 
        - Look at the references provided
        - Give me row text donot add any headers or formatting 

        Reference 1:

        The requirement is to enable users to print 4x6 item labels and shipping labels directly from Sales Order records in NetSuite, eliminating the current manual process. NetSuite does not natively support generating custom-format labels from Sales Orders. The built-in print functionality does not provide the ability to produce per-line labels that combine data from both the Sales Order and linked Work Orders onto compact label stock. There is also no native mechanism to selectively print labels for specific item lines based on Work Order linkage.This solution introduces a custom label printing workflow that allows users to select which SO lines (those with linked Work Orders) to print as individual 4x6 item labels, and to generate a standalone 4x6 shipping label.

        """,

        "questions":[],

        
    },

    "Test Scenarios": {
        "id":"1",
        "required_fields": [
            "project_name"
        ],
        "generation_rule":"""- Generate the requirement overview based on the project summary. 
        - mention why the requirement cannot be done in native system, why do we need customization
        - keep it brief and in one paragraph 
        - Look at the references provided
        - Give me row text donot add any headers or formatting 

        Reference 1:

        The requirement is to enable users to print 4x6 item labels and shipping labels directly from Sales Order records in NetSuite, eliminating the current manual process. NetSuite does not natively support generating custom-format labels from Sales Orders. The built-in print functionality does not provide the ability to produce per-line labels that combine data from both the Sales Order and linked Work Orders onto compact label stock. There is also no native mechanism to selectively print labels for specific item lines based on Work Order linkage.This solution introduces a custom label printing workflow that allows users to select which SO lines (those with linked Work Orders) to print as individual 4x6 item labels, and to generate a standalone 4x6 shipping label.

        """,

        "questions":[],

        
    },

  
}