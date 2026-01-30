const fs = require('fs');
const path = "/Users/bahmamadou/Desktop/GRH-ADMIN/frontend/react/template/src/feature-module/components/pages/Peoples-Teams-module/employees/employee-details/employeeDetailsClean.tsx";

const newContent = `    const renderEmploymentExperience = () => {
        if (!employee) {
            return null;
        }

        // Data preparation
        const jobTitle = employee.job_title || FALLBACK_TEXT;
        const employmentTypeLabel = employee.employment_type_details?.name || employee.contract_type_details?.name || FALLBACK_TEXT;
        const summaryStatus = employee.statut || employee.status || "Actif";
        const lastUpdated = employee.updated_at ? dayjs(employee.updated_at).format("DD MMM YYYY") : FALLBACK_TEXT;
        const hireDate = employee.date_embauche ? dayjs(employee.date_embauche).format("DD MMM YYYY") : FALLBACK_TEXT;
        const officeLabel = employee.office_details?.name || FALLBACK_TEXT;
        const managerLabel = employee.manager_details?.name || FALLBACK_TEXT;
        const lineManagerLabel = employee.line_manager_details?.name || FALLBACK_TEXT;
        
        const workingDaysChips = workingDays.length > 0 ? (
             <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {workingDays.map((day) => (
                    <span key={day} style={{ padding: "0.25rem 0.75rem", borderRadius: "999px", border: "1px solid var(--color-border)", fontSize: "0.75rem", background: "var(--color-bg)", color: "var(--color-text)" }}>
                        {day}
                    </span>
                ))}
             </div>
        ) : (<span style={{ color: "var(--color-muted)" }}>{FALLBACK_TEXT}</span>);

        return (
             <div style={{ ...THEME_STYLES, width: "100%", display: "flex", flexDirection: "column", backgroundColor: "var(--color-bg)", minHeight: "100vh" }}>
                 {/* A) Header Section */}
                 <div style={{ background: "var(--color-surface)", padding: "1.5rem 2rem", borderBottom: "1px solid var(--color-border)" }}>
                     <div className="d-flex justify-content-between align-items-start mb-4 flex-wrap gap-3">
                         <div>
                             <div className="mb-2">
                                <Link to={all_routes.employees} className="text-decoration-none" style={{ fontSize: "0.85rem", color: "var(--color-muted)" }}>
                                    <i className="ti ti-arrow-left me-1"/> Employés / Dossier
                                </Link>
                             </div>
                             <h2 style={{ fontSize: "1.75rem", fontWeight: 700, margin: 0, color: "var(--color-text)" }}>
                                 {employee.full_name}
                             </h2>
                             <div className="d-flex align-items-center gap-2 mt-2" style={{ color: "var(--color-muted)" }}>
                                 <span>{jobTitle}</span>
                                 <span>•</span>
                                 <StatusBadge status={summaryStatus} />
                             </div>
                         </div>
                         <div className="d-flex gap-2 flex-wrap">
                             <Button icon={<i className="ti ti-mail"/>} onClick={() => openActionModal("manager")}>Message</Button>
                             <Button type="primary" icon={<i className="ti ti-edit"/>} onClick={() => openActionModal("position")}>Éditer le profil</Button>
                             <Button icon={<i className="ti ti-bell"/>}>Alertes</Button>
                             <Button icon={<i className="ti ti-calendar-time"/>} onClick={() => openActionModal("workingDays")}>Jours travaillés</Button>
                         </div>
                     </div>

                     {/* B) Tabs */}
                     <div className="d-flex gap-2 border-bottom-0 overflow-auto pb-2">
                         {TAB_ITEMS.map((tab) => (
                             <span key={tab.key}>{renderTabButton(tab.key, tab.label, getTabCount(tab.key))}</span>
                         ))}
                     </div>
                 </div>

                 {/* C) Content Body - Grid 65% / 35% */}
                 <div style={{ padding: "2rem", background: "var(--color-bg)", flex: 1 }}>
                     <div className="row g-4">
                         {/* LEFT COL - 65% (col-xl-8) */}
                         <div className="col-12 col-xl-8">
                             <div className="card shadow-sm border-0 overflow-hidden" style={{ borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-md)" }}>
                                 <div className="card-header border-0" style={{ background: "linear-gradient(135deg, var(--gradient-header-start), var(--gradient-header-end))", color: "white", padding: "1.5rem" }}>
                                     <div className="d-flex align-items-center gap-3">
                                         <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                             <i className="ti ti-briefcase fs-4"/>
                                         </div>
                                         <div>
                                             <h5 className="mb-0 text-white" style={{ fontSize: "1.1rem" }}>Informations sur l'emploi</h5>
                                             <small style={{ opacity: 0.8 }}>Détails contractuels et rattachements</small>
                                         </div>
                                     </div>
                                 </div>
                                 <div className="card-body p-4" style={{ backgroundColor: "var(--color-surface)" }}>
                                     <EmploymentRowCard icon="ti-id-badge" label="Position" value={jobTitle} borderColor="var(--color-primary)" action={{label: "Modifier", icon: "ti-edit", onClick: () => openActionModal("position")}} />
                                     <EmploymentRowCard icon="ti-user" label="Manager" value={managerLabel} borderColor="var(--color-info)" action={{label: "Affecter", icon: "ti-user-plus", onClick: () => openActionModal("manager")}} />
                                     <EmploymentRowCard icon="ti-sitemap" label="Rapporte à" value={lineManagerLabel} borderColor="var(--color-success)" action={{label: "Ajouter", icon: "ti-plus", onClick: () => openActionModal("lineManager")}} />
                                     <EmploymentRowCard icon="ti-building" label="Bureau" value={officeLabel} borderColor="var(--color-warning)" action={{label: "Changer", icon: "ti-pencil", onClick: () => openActionModal("office")}} />
                                     <EmploymentRowCard icon="ti-calendar" label="Jours travaillés" value={workingDaysChips} borderColor="var(--color-danger)" action={{label: "Gérer", icon: "ti-settings", onClick: () => openActionModal("workingDays")}} />
                                     <EmploymentRowCard icon="ti-calendar-event" label="Date d'embauche" value={<span style={{ fontWeight: 600 }}>{hireDate}</span>} borderColor="var(--color-secondary)" />
                                 </div>
                             </div>
                         </div>

                         {/* RIGHT COL - 35% (col-xl-4) */}
                         <div className="col-12 col-xl-4">
                             <div className="d-flex flex-column gap-4">
                                 {/* Summary Card */}
                                 <div className="card shadow-sm border-0" style={{ borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
                                     <div className="card-header bg-white border-bottom p-4">
                                         <div className="d-flex justify-content-between align-items-center">
                                             <h5 className="mb-0 fw-bold">Résumé</h5>
                                             <StatusBadge status={summaryStatus} />
                                         </div>
                                     </div>
                                     <div className="card-body p-4">
                                        <div className="d-flex flex-column gap-3">
                                            <div className="d-flex justify-content-between">
                                                <span className="text-muted">Bureau</span>
                                                <span className="fw-semibold">{officeLabel}</span>
                                            </div>
                                            <div className="d-flex justify-content-between">
                                                <span className="text-muted">Manager</span>
                                                <span className="fw-semibold text-truncate" style={{ maxWidth: "150px" }}>{managerLabel}</span>
                                            </div>
                                            <div className="d-flex justify-content-between">
                                                <span className="text-muted">Rapporte à</span>
                                                <span className="fw-semibold text-truncate" style={{ maxWidth: "150px" }}>{lineManagerLabel}</span>
                                            </div>
                                            <div className="d-flex justify-content-between">
                                                <span className="text-muted">Embauche</span>
                                                <span className="fw-semibold">{hireDate}</span>
                                            </div>
                                            <div className="d-flex justify-content-between">
                                                <span className="text-muted">Collaborateurs directs</span>
                                                <span className="fw-bold">{reportees.length}</span>
                                            </div>
                                            <div className="d-flex justify-content-between">
                                                <span className="text-muted">Matricule</span>
                                                <span className="fw-semibold">#{employee.matricule || "—"}</span>
                                            </div>
                                        </div>
                                        <div className="mt-4 pt-3 border-top text-center text-muted small">
                                            Dernière mise à jour : {lastUpdated}
                                        </div>
                                     </div>
                                 </div>

                                 {/* Actions Quick Card */}
                                 <div className="card shadow-sm border-0" style={{ borderRadius: "var(--radius-lg)", background: "linear-gradient(135deg, var(--color-primary), var(--gradient-header-end))", color: "white" }}>
                                     <div className="card-body p-4">
                                         <h5 className="mb-4 text-white fw-bold">Actions rapides</h5>
                                         <div className="d-flex flex-column gap-2">
                                             <button type="button" className="btn btn-light w-100 text-start d-flex align-items-center gap-2" onClick={() => openActionModal("manager")} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white" }}>
                                                 <i className="ti ti-user-plus"/> Affecter un manager
                                             </button>
                                             <button type="button" className="btn btn-light w-100 text-start d-flex align-items-center gap-2" onClick={() => openActionModal("lineManager")} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white" }}>
                                                 <i className="ti ti-plus"/> Ajouter un responsable
                                             </button>
                                             <button type="button" className="btn btn-light w-100 text-start d-flex align-items-center gap-2" onClick={() => openActionModal("office")} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white" }}>
                                                 <i className="ti ti-building"/> Modifier le bureau
                                             </button>
                                             <button type="button" className="btn btn-light w-100 text-start d-flex align-items-center gap-2" onClick={() => openActionModal("workingDays")} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white" }}>
                                                 <i className="ti ti-calendar-time"/> Assigner les jours
                                             </button>
                                         </div>
                                     </div>
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
        );
    };`;

let content = fs.readFileSync(path, 'utf8');

const updatedContent = content.replace(
    /const renderEmploymentExperience = \(\) => \{[\s\S]*?^    \};/gm, 
    newContent
);

if (content === updatedContent) {
    console.error("No change made. Regex mismatch.");
    // Try a more lenient regex or logic
    const startMarker = "const renderEmploymentExperience = () => {";
    const startIndex = content.indexOf(startMarker);
    if (startIndex === -1) {
         console.error("Start marker not found.");
         process.exit(1);
    }
    
    // Naively find the end. We know it ends with specific lines. 
    // Assuming indentation is consistent, counting braces is best.
    let braceCount = 0;
    let endIndex = -1;
    let foundStart = false;
    
    for (let i = startIndex; i < content.length; i++) {
        if (content[i] === '{') {
            braceCount++;
            foundStart = true;
        } else if (content[i] === '}') {
            braceCount--;
        }
        
        if (foundStart && braceCount === 0) {
            endIndex = i;
            break;
        }
    }
    
    if (endIndex !== -1) {
        const finalContent = content.substring(0, startIndex) + newContent + content.substring(endIndex + 1);
        fs.writeFileSync(path, finalContent, 'utf8');
        console.log("Success with brace counting.");
    } else {
        console.error("Could not find end of function.");
    }
} else {
    fs.writeFileSync(path, updatedContent, 'utf8');
    console.log("Success with regex.");
}
