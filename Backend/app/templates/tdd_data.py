SECTION_DATA = {
    "Requirement Overview": {
        "required_fields": [
            "project_name"
        ],
        "generation_rule":"""- Generate the requirement overview based on the project summary. 
        - mention why the requirement cannot be done in native system, why do we need customization
        - keep it breif and in one paragraph 
        - Look at the references provided
        - Give me row text donot add any headers or formatting 

        Reference 1:

        The requirement is to enable users to print 4x6 item labels and shipping labels directly from Sales Order records in NetSuite, eliminating the current manual process. NetSuite does not natively support generating custom-format labels from Sales Orders. The built-in print functionality does not provide the ability to produce per-line labels that combine data from both the Sales Order and linked Work Orders onto compact label stock. There is also no native mechanism to selectively print labels for specific item lines based on Work Order linkage.This solution introduces a custom label printing workflow that allows users to select which SO lines (those with linked Work Orders) to print as individual 4x6 item labels, and to generate a standalone 4x6 shipping label.

        """,

        "questions":[],

        
    },

    "Architecture": {
        "required_fields": [
            "source_system",
            "target_system"
        ]
    },

    "Error Handling": {
        "required_fields": [
            "retry_strategy"
        ]
    }
}