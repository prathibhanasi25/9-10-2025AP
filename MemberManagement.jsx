import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { Grid, Button, Tooltip, IconButton } from "@mui/material";
import { useAuth } from "../../components/authContext";
import { SearchMember_MemberManagementPage } from "../../services/api";
import RefreshIcon from "@mui/icons-material/Refresh";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

export default function MemberManagement() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);

  const [filters, setFilters] = useState({
    name: "",
    familyId: "",
    mobileNo: "",
    dateFrom: "",
    dateTo: "",
  });

  useEffect(() => {
    handleSearch();
  }, [filters]);

  const handleSearch = async () => {
    try {
      const response = await SearchMember_MemberManagementPage(filters);
      const users = Array.isArray(response) ? response : [];

      const formattedData = users.map((u) => ({
        memberID: u.memberID,
        familyId: u.familyID,
        name: `${u.firstName} ${u.lastName}`,
        mobileNo: u.mobileNo,
        noOfMembers: u.numberOfMembers,
        noOfBillReviews: u.numberOfBillReviews,
        familyTooltip: u.familyTooltip,
        familyMembers: u.familyMembers || [],
      }));

      setRows(formattedData);
    } catch (error) {
      console.error("Search error:", error);
      alert("Search failed. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFilters({
      name: "",
      familyId: "",
      mobileNo: "",
      dateFrom: "",
      dateTo: "",
    });
    handleSearch();
  };

  return (
    <Layout title="Member Management">
      <div className="bg-#FAF7FF-50 ">
        <div>Welcome, {user.role}</div>

        {/* Search Filters */}
        <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={2.5}>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Search By Name
              </label>
              <input
                type="text"
                name="name"
                value={filters.name}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </Grid>

            <Grid item xs={12} sm={6} md={2.5}>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Search By Family ID
              </label>
              <input
                type="text"
                name="familyId"
                value={filters.familyId}
                onChange={handleChange}
                placeholder="e.g. F-12345"
                className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </Grid>

            <Grid item xs={12} sm={6} md={2.5}>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Search By Mobile #
              </label>
              <input
                type="text"
                name="mobileNo"
                value={filters.mobileNo}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </Grid>

            <Grid item xs={6} sm={3} md={1.5}>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Date From
              </label>
              <input
                type="date"
                name="dateFrom"
                value={filters.dateFrom}
                onChange={handleChange}
                className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </Grid>

            <Grid item xs={6} sm={3} md={1.5}>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Date To
              </label>
              <input
                type="date"
                name="dateTo"
                value={filters.dateTo}
                onChange={handleChange}
                className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </Grid>

            <Grid item xs={12} sm={12} md={1}>
              <Button
                variant="contained"
                color="primary"
                className="h-full w-full capitalize flex items-center justify-center space-x-1"
                startIcon={<RefreshIcon />}
                onClick={handleReset}
              >
                Reset
              </Button>
            </Grid>
          </Grid>
        </div>

        {/* Member List */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold text-gray-700 mb-4">Member List</h2>

          <table className="w-full table-fixed border-collapse text-sm text-gray-600">
            <thead className="bg-purple-50 text-gray-600 font-semibold text-left">
              <tr>
                <th className="p-3 w-1/6">FAMILY ID</th>
                <th className="p-3 w-1/4">NAME</th>
                <th className="p-3 w-1/5">MOBILE #</th>
                <th className="p-3 w-1/12"># OF MEMBERS</th>
                <th className="p-3 w-1/12"># OF BILL REVIEWS</th>
                <th className="p-3 w-1/4">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? (
                rows.map((m) => (
                  <tr
                    key={m.memberID}
                    className="border-t border-purple-200 hover:bg-purple-50"
                  >
                    <td className="p-3">{m.familyId}</td>
                    <td className="p-3">{m.name}</td>
                    <td className="p-3">{m.mobileNo}</td>

                    <td className="p-3 flex items-center space-x-1">
                      <span>{m.noOfMembers}</span>
                      {m.familyMembers && m.familyMembers.length > 0 && (
                        <Tooltip
                          arrow
                          title={
                            <div>
                              {m.familyMembers.map((fm, idx) => (
                                <div key={idx}>
                                  {fm.relationship} – {fm.firstName}{" "}
                                  {fm.lastName}
                                </div>
                              ))}
                            </div>
                          }
                        >
                          <IconButton size="small">
                            <InfoOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </td>

                    <td className="p-3">{m.noOfBillReviews}</td>
                    <td className="p-3 space-x-2 text-indigo-600 text-sm">
                      <button className="hover:underline">Insurance</button>|
                      <button className="hover:underline">Vault</button>|
                      <button className="hover:underline">Ledger</button>|
                      <button className="hover:underline">Bill Review</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center p-6 text-gray-400">
                    No members found. Please use the search above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
