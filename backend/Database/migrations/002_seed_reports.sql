
INSERT INTO reports (
    title, reference, category, severity, status, report_date,
    summary, methodology, observations, conclusion, recommendations
)
VALUES
(
    'SSH Service Security Assessment',
    'LAB-PENTEST-001',
    'Pentest',
    'High',
    'Published',
    '2026-12-10',
    'Demonstration assessment of SSH service exposure and configuration.',
    'Review of the documented test scope, service configuration and security observations in an authorized lab environment.',
    ARRAY[
        'SSH service identified on the demonstration target.',
        'Authentication configuration requires further review.',
        'Access restrictions should be verified.'
    ],
    'The demonstration assessment identifies configuration points that should be reviewed before deployment.',
    ARRAY[
        'Disable password authentication when key-based authentication is appropriate.',
        'Restrict SSH access to authorized networks.',
        'Monitor authentication attempts and review access logs.'
    ]
),
(
    'Account Lockout Policy Review',
    'LAB-VULN-002',
    'Vulnerability Assessment',
    'Medium',
    'In Review',
    '2026-12-12',
    'Review of account lockout controls in a fictional environment.',
    'Documentary review of account security requirements and identification of missing protective controls.',
    ARRAY[
        'Account lockout requirements need to be documented.',
        'Repeated authentication failures should be monitored.'
    ],
    'The reviewed scenario highlights the importance of consistent account protection controls.',
    ARRAY[
        'Define an appropriate account lockout policy.',
        'Monitor repeated failed authentication attempts.',
        'Review exceptions and recovery procedures.'
    ]
),
(
    'Security Event Monitoring Review',
    'LAB-SOC-003',
    'SOC',
    'Low',
    'Draft',
    '2026-12-15',
    'Demonstration review of security event classification and monitoring.',
    'Review of sample security events and their severity classification.',
    ARRAY[
        'Events are categorized by severity.',
        'Additional investigation context can improve alert handling.'
    ],
    'Consistent event classification supports more structured security monitoring.',
    ARRAY[
        'Document alert triage procedures.',
        'Include investigation context in event records.',
        'Review severity classification regularly.'
    ]
)
ON CONFLICT (reference) DO NOTHING;
