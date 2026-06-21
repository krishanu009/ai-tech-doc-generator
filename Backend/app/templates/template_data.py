TEMPLATE_DATA = [
    {
        "text": "Automatic RMA Creation from Core Charge Invoices",
        "hasContent": True,
        "level": "TITLE",
        "content": "Presented by:\nBeyond Cloud Consulting\nDate: 21st May-2026\nPrepared by: Mitesh Sharma\nCopyright © 2025 Beyond Cloud, Inc. and/or its affiliates. All rights reserved.\nAny reproduction or distribution of any part of this document without the prior written permission of Beyond Cloud, Inc. is strictly prohibited.\nThe information included in this document is confidential and proprietary information of Beyond Cloud, Inc.",
        "order": 1
    },
    {
        "text": "Project Information",
        "hasContent": True,
        "level": "TITLE",
        "content": "Solution Title\nAutomatic RMA Creation from Core Charge Invoices\nImplementation Name\nKirks Automotive - NetSuite Implementation\nCustomer Name\nKirks Automotive\nDocument Owner\nBeyond Cloud Consulting\nProject Manager\nVikas Malik",
        "order": 2
    },
    {
        "text": "Document Version History",
        "level": "TITLE",
        "hasContent": True,
        "content": "Rev\nDate\nAuthor(s)\nChange Summary\n1.0\n2026-05-21\nMitesh Sharma\nInitial Version\n1.1\n2026-05-22\nKrishanu Deb\nAdded technical details",
        "order": 3
    },
    {
        "text": "Table of Contents",
        "level": "TITLE",
        "hasContent": True,
        "content": "1 Purpose\t4\n2 Solution Overview\t4\n2.1 Requirement Overview:\t4\n2.2 Solution Overview:\t4\n2.3 Objective:\t5\n2.4 Design\t5\n2.4.1 Invoice\t5\n2.4.3  Script Design\t5\n3 Solution Assumptions\t7\n4 Automation\t7\n4.1 Map Reduce Script\t7\n5 Script Deployment\t8\n6 Use Cases\t8\n6.1 Test Scenarios\t8",
        "order": 4
    },
    {
        "text": "",
        "level": "HEADING1",
        "hasContent": False,
        "content": "",
        "order": 5
    },
    {
        "text": "1 Purpose",
        "level": "HEADING1",
        "hasContent": True,
        "content": "The purpose of this document is to summarize technical requirements captured by Beyond Cloud, Inc. Professional Services during the business process mapping phase of the implementation.\nThis document represents information gathered in meetings held with the internal teams and customers, which enables the Beyond Cloud team to map an efficient flow in the NetSuite application.  Once complete, this document will serve as a blueprint for the Beyond Cloud team to develop and configure the application, NetSuite version 2026.1.\nA series of meetings, focusing on the key areas of the delivery, were used as a starting point for this exercise. This document is inclusive of all custom script requirements provided by the Customer.",
        "order": 6
    },
    {
        "text": "2 Solution Overview",
        "level": "HEADING1",
        "hasContent": False,
        "content": "",
        "order": 7
    },
    {
        "text": "2.1 Requirement Overview:",
        "hasContent": False,
        "level": "HEADING2",
        "content": "",
        "order": 8
    },
    {
        "text": "2.2 Solution Overview:",
        "hasContent": False,
        "level": "HEADING2",
        "content": "",
        "order": 9
    },
    {
        "text": "2.3 Objective:",
        "hasContent": False,
        "level": "HEADING2",
        "content": "",
        "order": 10
    },
    {
        "text": "2.4 Design",
        "hasContent": False,
        "level": "HEADING2",
        "content": "",
        "order": 11
    },
    {
        "text": "2.4.1 Invoice",
        "hasContent": True,
        "level": "HEADING3",
        "content": "Field Name\nField Id\nField Type\nComments\nHeader Fields\nCustom Fields — on Invoice\nCore RMA Created?\ncustbody_bcc_kirks_core_rma_created\nCheckbox\nSpecify if the invoice is already processed with RMA or not.\nCore record\ncustbody_bcc_core\nList/Record\nLinks to the created Core record.",
        "order": 12
    },
    {
        "text": "2.4.3  Script Design",
        "level": "HEADING3",
        "hasContent": True,
        "content": "Script Parameter Name\nScript parameter Id\nType\nComments\nScript Record Fields\nCore RMA Invoice Search\ncustscript_bcc_mr_core_rma_search\nList/Record\nRefers to the saved search for the map reduce",
        "order": 13
    },
    {
        "text": "3 Solution Assumptions",
        "hasContent": False,
        "level": "HEADING1",
        "content": "",
        "order": 14
    },
    {
        "text": "4 Automation",
        "level": "HEADING1",
        "hasContent": False,
        "content": "",
        "order": 15
    },
    {
        "text": "",
        "level": "HEADING1",
        "hasContent": False,
        "content": "",
        "order": 16
    },
    {
        "text": "5 Script Deployment",
        "hasContent": True,
        "level": "HEADING1",
        "content": "Execute As Role: \tAdministrator\nAudience: \t\tAll Roles\nStatus:                                   Deployed\nRecord:                                  N/A",
        "order": 17
    },
    {
        "text": "6 Use Cases",
        "level": "HEADING1",
        "hasContent": False,
        "content": "",
        "order": 18
    },
    {
        "text": "6.1 Test Scenarios",
        "hasContent": True,
        "level": "HEADING2",
        "content": "Test #\nDescription\nResult\nTC#-001\nInvoice does not have Core Record populated.\nInvoice is skipped and no RMA is created.\nTC#-002\nInvoice has Core Record but Core RMA Created? is already checked.\nInvoice is skipped so no duplicate RMA is created.\nTC#-003\nCore Record exists but none of the core charge lines are eligible for return because they were applied to banked cores.\nNo RMA should be created for those lines. Invoice should remain unprocessed and be marked as core RMA created\nTC#-004\nInvoice contains core charge lines and customer preference requires zero-value core but still maintains core balance.\nRMA is created and the eligible core lines appear with zero value.\nTC#-005\nTransformation succeeds but line replacement from core charge item to core item fails.\nRMA creation should stop and the invoice should remain unflagged so it can be retried after correction.\nTC#-006\nOne invoice contains mixed eligible and ineligible core lines.\nOnly eligible core lines are retained on the RMA; ineligible lines are removed.\nTC#-007\nCore item link is missing on the core charge item record.\nScript returns an error and does not create an incomplete RMA.\nTC#-008\nRMA is created successfully but invoice update to set Core RMA Created? fails.\nRMA remains created, but when next time script runs the duplicate RMA should not be created and script should try to flag the invoice as done.\nsales@beyondcloudconsulting.com",
        "order": 19
    }
]